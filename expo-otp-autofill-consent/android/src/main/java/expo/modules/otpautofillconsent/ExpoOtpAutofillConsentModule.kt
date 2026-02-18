package expo.modules.otpautofillconsent

import android.app.Activity
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.Build
import com.google.android.gms.auth.api.phone.SmsRetriever
import com.google.android.gms.common.api.CommonStatusCodes
import com.google.android.gms.common.api.Status
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.exception.CodedException

private const val SMS_CONSENT_REQUEST = 2

class ExpoOtpAutofillConsentModule : Module() {

  private val context: Context
    get() = appContext.reactContext
      ?: throw CodedException("React context is not available")

  private val smsReceiver = object : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
      if (SmsRetriever.SMS_RETRIEVED_ACTION == intent.action) {
        val extras = intent.extras
        val status = extras?.get(SmsRetriever.EXTRA_STATUS) as? Status

        when (status?.statusCode) {
          CommonStatusCodes.SUCCESS -> {
            val message = extras.get(SmsRetriever.EXTRA_SMS_MESSAGE) as? String
            if (message != null) {
              sendEvent("onSmsReceived", mapOf("message" to message))
            } else {
              val consentIntent = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                extras.getParcelable(SmsRetriever.EXTRA_CONSENT_INTENT, Intent::class.java)
              } else {
                @Suppress("DEPRECATION")
                extras.getParcelable(SmsRetriever.EXTRA_CONSENT_INTENT)
              }
              try {
                if (consentIntent != null) {
                  appContext.currentActivity?.startActivityForResult(consentIntent, SMS_CONSENT_REQUEST)
                }
              } catch (e: Exception) {
                android.util.Log.e("ExpoOtpAutofillConsent", "Failed to start consent intent", e)
              }
            }
          }

          CommonStatusCodes.TIMEOUT -> {
            sendEvent(
              "onSmsTimeout",
              mapOf("message" to "Timeout waiting for SMS")
            )
          }
        }
      }
    }
  }

  private var isReceiverRegistered = false

  override fun definition() = ModuleDefinition {
    Name("ExpoOtpAutofillConsent")

    Events("onSmsReceived", "onSmsTimeout")

    OnActivityResult { _, payload ->
      if (payload.requestCode == SMS_CONSENT_REQUEST) {
        if (payload.resultCode == Activity.RESULT_OK && payload.data != null) {
          val message = payload.data?.getStringExtra(SmsRetriever.EXTRA_SMS_MESSAGE)
          if (message != null) {
            sendEvent("onSmsReceived", mapOf("message" to message))
          } else {
            android.util.Log.e("ExpoOtpAutofillConsent", "Consent granted but message is null")
          }
        } else {
          sendEvent("onSmsTimeout", mapOf("message" to "Consent denied or failed"))
        }
      }
    }

    Function("startSmsUserConsent") { senderPhoneNumber: String? ->
      val client = SmsRetriever.getClient(context)
      val task = client.startSmsUserConsent(senderPhoneNumber)

      task.addOnSuccessListener {
        registerReceiver()
      }

      task.addOnFailureListener { e ->
        android.util.Log.e("ExpoOtpAutofillConsent", "Failed to start User Consent", e)
        sendEvent(
          "onSmsTimeout",
          mapOf("message" to "Failed to start User Consent: ${e.message}")
        )
      }
    }

    Function("removeSmsListener") {
      unregisterReceiver()
    }

    OnDestroy {
      unregisterReceiver()
    }
  }

  private fun registerReceiver() {
    if (!isReceiverRegistered) {
      val intentFilter = IntentFilter(SmsRetriever.SMS_RETRIEVED_ACTION)

      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        context.registerReceiver(
          smsReceiver,
          intentFilter,
          Context.RECEIVER_EXPORTED
        )
      } else {
        @Suppress("DEPRECATION")
        context.registerReceiver(smsReceiver, intentFilter)
      }

      isReceiverRegistered = true
    }
  }

  private fun unregisterReceiver() {
    if (isReceiverRegistered) {
      try {
        context.unregisterReceiver(smsReceiver)
      } catch (_: IllegalArgumentException) {
        // Receiver already unregistered
      }
      isReceiverRegistered = false
    }
  }
}
