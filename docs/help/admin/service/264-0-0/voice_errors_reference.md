---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4a14462b0ddde3483995a67d7ffdf90b82335355c37d3407d3e05c47e74298b
title: Troubleshoot Errors for Salesforce Voice with Telephony Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_errors_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_errors_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2253db958ec2248d9df298801c8ed192bf3565db4e532647278131c9c6a1cfd9
description: Check your error message against our reference list to see what action to take to make reps' calls and the supervisor experience run smoothly. Use this list to identify softphone messages that originate in the Salesforce platform instead of messages that a telephony or CCaaS partner adds through their own connector.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Troubleshoot Errors for Salesforce Voice with Telephony Providers

Check your error message against our reference list to see what action to take to make reps' calls and the supervisor experience run smoothly. Use this list to identify softphone messages that originate in the Salesforce platform instead of messages that a telephony or CCaaS partner adds through their own connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>. This article applies to:</p>
            <ul>
              <li>Salesforce Voice with Partner Telephony</li>

              <li>Salesforce Voice with Amazon Connect</li>

              <li>Salesforce Voice with Partner Telephony from Amazon Connect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note For errors and messages that originate in Amazon Connect but are available in Salesforce Voice, see [Troubleshoot Errors from Amazon Connect in Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_amazon_connect_errors_reference.htm&language=en_US). For errors and messages in Salesforce Voice (native telephony), see [Troubleshoot Error and Information Codes for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_troubleshoot_error_info_code.htm&language=en_US).

## Connection and Initialization Errors

   
| Error Message | Console Log Label | Why This Appears | Action to Take |
| --- | --- | --- | --- |
| We can't communicate with the telephony system. Try refreshing your browser, or ask your Salesforce admin for help. | `GENERIC_ERROR` | This is a catch-all error, a fallback used when a failure doesn't map to a more specific type. For example, the softphone lost communication with the telephony backend. | Ask the rep to refresh the browser. Check contact center configuration and telephony connectivity. |
| We can't connect your call. Refresh the page and try again. If the issue continues, contact your Salesforce admin for help. | `AGENT_ERROR` | The call couldn't be connected. There was a connection failure during call setup. | Ask the rep to refresh the page and retry. Investigate telephony connectivity if persistent. |
| Connection timed out. Check your network and try again. | `TIMEOUT_ERROR` | An operation didn't complete in time. The softphone waited past its timeout for a backend response. | Ask the rep to check their network connection and retry. Review network, VPN, and proxy latency. |
| The call service couldn't connect. Check your connection or configuration and try again. | `UNABLE_TO_CONNECT_TO_AGENT` | The calling service could not establish a rep connection. There was a failure bringing up the rep’s calling session. | Ask the rep to check their network connection and retry. Verify contact center and connector configuration. |
| Wait for your softphone to load, or refresh your browser to initiate the calling service. | `AGENT_NOT_INITIALIZED` | An action was attempted before the softphone finished initializing. The rep acted before the connector was ready. | Ask the rep to wait for load or refresh. |
| We can't set up the message bridge component. Ask your Salesforce admin to check the contact center settings. | `MESSAGE_BRIDGE_INIT_FAILED` | The message-bridge component configured for the contact center couldn't be initialized. | Ask the rep to refresh. |

## Browser, Device and Media Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.25%">
          <col style="width:18.75%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e232">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e235">Console Log Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e238">Why This Appears</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e241">Action to Take</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e232 ">Enable the microphone in your browser.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e235 "><code>MICROPHONE_NOT_SHARED</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e238 ">The rep doesn't have the microphone enabled in the browser settings for the site
              that’s running the Voice softphone.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e241 ">For Chrome, see <a href="https://support.google.com/chrome/answer/2693767?hl=en" target="_blank">Use your camera and microphone in Chrome</a>. If using Firefox, see <a href="https://support.mozilla.org/en-US/kb/firefox-page-info-window" target="_blank">Firefox Page Info window</a>. After updating the microphone permission setting, reload the Salesforce app.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e232 ">This browser isn't supported. Please try again with another browser.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e235 "><code>UNSUPPORTED_BROWSER</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e238 ">The rep is using a browser that isn't supported. Voice supports the latest stable browser version of Google Chrome, Mozilla Firefox, and Microsoft Edge (Chromium) only.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e241 ">Ask the rep to switch to a supported browser.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e232 ">Looks like you're logged in on different browsers, like Chrome and Firefox. Access Salesforce Voice from one browser at a time.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e235 "><code>USER_BUSY_ERROR</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e238 ">The rep has an active Voice session in another browser.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e241 ">Ask the rep to use one browser only.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e232 ">We couldn't locate your devices. Check your browser permissions and try again.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e235 "><code>CAN_NOT_GET_AUDIO_DEVICES</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e238 ">Audio input/output devices couldn't be identified, or there are no devices present.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e241 ">
              <p>Ask the rep to check browser permissions and device connections.</p>
              <p style="margin-bottom:0;">Make sure that browser device permissions are allowed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Virtual Desktop (VDI) Errors

   
| Error Message | Console Log Label | Why This Appears | Action to Take |
| --- | --- | --- | --- |
| Looks like there’s an issue with your voice call VDI setup. Try refreshing your browser, then ask your Salesforce admin for help with code E-1018. | `VDI_STRATEGY_NOT_SUPPORTED` | The VDI audio strategy/optimization negotiation isn't supported for the call. | Ask the rep to refresh. Review VDI audio-optimization setup. |
| Looks like there’s an issue with your voice call VDI setup. Try refreshing your browser, then ask your Salesforce admin for help with code E-1019. | `VDI_REDIR_NOT_SUPPORTED` | VDI audio redirection isn't supported/available. | Ask the rep to refresh. Review VDI redirection configuration. |

## Authentication, Login and Channel Loading Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.25%">
          <col style="width:18.75%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e427">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e430">Console Log Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e433">Why This Appears</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e436">Action to Take</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't log you in to telephony provider. Try refreshing your browser, or ask your Salesforce admin for help.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>AUTHENTICATION_ERROR</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">Authentication to the telephony provider failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Ask the rep to refresh the browser. Check SSO / provider auth configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">Log in needed.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>LOGIN_REQUIRED</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">The rep must log in to telephony before continuing.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Ask the rep to log in by selecting a presence status in Omni-Channel.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't log you in. Try refreshing your browser, or ask your Salesforce admin for help.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>CAN_NOT_LOG_IN</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">Login to the telephony system failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">
              <p>Ask the rep to refresh the browser.</p>
              <p style="margin-bottom:0;">Check the contact center/connector configuration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't log you out. Try refreshing your browser, or ask your Salesforce admin for help.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>CAN_NOT_LOG_OUT</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">Logout from the telephony system failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Ask the rep to refresh the browser. Investigate if persistent.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't log you in into the Voice channel. Try refreshing your browser, or ask your Salesforce admin for help with code E-{0}.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>CAN_NOT_LOG_IN_VOICE_CHANNEL</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">Login to the Voice channel failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">
              <p>Ask the rep to refresh the browser.</p>
              <p style="margin-bottom:0;">Check Omni-Channel Voice channel setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't log you in. Tell your Salesforce admin to check the parameters in the Call Center settings.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>INVALID_PARAMS</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">Login parameters are invalid/missing. There are misconfigured Call Center parameters.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Fix parameters in Call Center settings.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't display the login page. Tell your Salesforce admin to check the parameters in the Call Center settings.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>INVALID_LOGIN_URL</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">The configured login URL is invalid. There’s an incorrect or missing login URL in Call
              Center configuration.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Correct the login URL in Call Center settings.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We can't get the login settings. Try again.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>CAN_NOT_GET_LOGIN_SETTINGS</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">The softphone couldn't retrieve login settings.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Ask the rep to retry login. Verify Contact Center configuration if persistent.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e427 ">We couldn't load the Voice connector. You're not listed as a contact center user, or
              there’s no Salesforce Voice channel. Ask your Salesforce admin for help with code
              E-6001.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e430 "><code>NO_SUPPORTED_CHANNEL</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e433 ">The rep isn't a user in the contact center or no Voice channel exists.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e436 ">Add the user to the contact center or configure a Voice channel.</td>

          </tr>
        </tbody>
      </table>

## Rep Status and Presence Errors

   
| Error Message | Console Log Label | Why This Appears | Action to Take |
| --- | --- | --- | --- |
| We can't update your status. Ask your Salesforce admin for help. | `INVALID_AGENT_STATUS` | The requested rep status is invalid. | Review presence status configuration. |
| We can't update your status. Try again later. | `CAN_NOT_SET_AGENT_STATUS` | The status update failed. | Ask the rep to retry updating their status. Investigate if persistent. |
| Something went wrong. Try again or ask your admin for help. | `CAN_NOT_SET_AGENT_CONFIG` | Rep configuration couldn't be applied. | Ask the rep to retry their action. Review the rep configuration. |

## Call Control Errors

   
| Error Message | Console Log Label | Why This Appears | Action to Take |
| --- | --- | --- | --- |
| We can't complete the call. Check the phone number and try again. | `CAN_NOT_START_THE_CALL` | An outbound call couldn't be placed. Call initiation failed. | Ask the rep to verify the number and retry. Check outbound calling configuration if persistent. |
| No work needed for this call. Either the caller hung up or the call was rerouted. On to the next customer! | `CAN_NOT_ACCEPT_THE_CALL` | There was nothing to accept. The work is gone because the caller hung up or the work rerouted before the rep accepted. | Ask the rep to move to next work. |
| We've routed the work to another rep because you weren't able to accept it. | `CALL_REJECTED_CONNECTOR_NOT_READY` | Work assigned to this rep was canceled and rerouted to another rep because this rep couldn't accept it. | No action needed for this work; it’s already reassigned. Ask the rep to keep the softphone loaded, stay logged in, and make sure their status is current so that future work routes cleanly. If frequent, investigate why the connector isn't ready at assignment time. For example, the connector isn't fully initialized, there’s a stale rep status, or there’s an issue with vendor-side capacity/readiness. |
| You can't start a preview call while on a call. | `CAN_NOT_START_THE_PREVIEW_CALL` | There was a preview call attempted during an active call. | Ask the rep to finish the current call first. |
| We can't decline the call. Try refreshing your browser, or ask your Salesforce admin for help. | `CAN_NOT_DECLINE_THE_CALL` | The decline action failed. | Ask the rep to refresh the browser. Investigate if persistent. |
| We couldn't end your call. Refresh the page and try again. | `CAN_NOT_END_THE_CALL` | The end or hang-up action failed. | Ask the rep to refresh the browser and retry. Investigate if persistent. |
| We can't hold your call. Try again. | `CAN_NOT_HOLD_CALL` | The hold action failed. | Ask the rep to retry the hold action. |
| We can't resume your call. Try again. | `CAN_NOT_RESUME_CALL` | The resume-from-hold action failed. | Ask the rep to retry the resume action. |
| We can't mute your call. Try again. | `CAN_NOT_MUTE_CALL` | The mute action failed. | Ask the rep to retry the mute action. |
| We can't unmute your call. Try again. | `CAN_NOT_UNMUTE_CALL` | The unmute action failed. | Ask the rep to retry the unmute action. |
| We can't mute or unmute your call. Try again. | `CAN_NOT_TOGGLE_MUTE` | The mute/unmute toggle failed. | Ask the rep to retry the mute or unmute action. |
| We can't hold or resume your call. Try again. | `CAN_NOT_TOGGLE_HOLD` | The hold/resume toggle failed. | Ask the rep to retry the hold or resume action. |

## Recording and Transcription Errors

   
| Error Message | Console Log Label | Why This Appears | Action to Take |
| --- | --- | --- | --- |
| We can't pause or resume the recording. Try again. | `CAN_NOT_TOGGLE_RECORD` | The pause/resume recording toggle failed. | Ask the rep to retry the pause or resume recording action. |
| We can't pause the recording. Try again. | `CAN_NOT_PAUSE_RECORDING` | Pause recording failed. | Ask the rep to retry the pause recording action. |
| We can't resume the recording. Try again. | `CAN_NOT_RESUME_RECORDING` | Resume recording failed. | Ask the rep to retry the resume recording action. |
| Recording was paused, but we're having trouble pausing transcription. You might see a mismatch between the call recording and transcript. | `CAN_NOT_PAUSE_TRANSCRIPTION` | Recording paused, but transcription did not. | Rep can be aware of possible mismatch between the call recording and transcript. Investigate transcription service if frequent. |
| Recording was resumed, but we're having trouble resuming transcription. You might see a mismatch between the call recording and transcript. | `CAN_NOT_RESUME_TRANSCRIPTION` | Recording resumed, but transcription did not. | Rep can be aware of possible mismatch between the call recording and transcript. Investigate transcription service if frequent. |

## Transfer, Conference, and Participant Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.25%">
          <col style="width:18.75%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1074">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1077">Console Log Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1080">Why This Appears</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1083">Action to Take</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">Participant does not exist in the call.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>INVALID_PARTICIPANT</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">The action targeted a participant that’s not present.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to select a valid participant.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">Invalid participant. We can't end the call for the given participant.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_HANGUP_PARTICIPANT</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">Couldn't remove or hang up the specified participant.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to retry hanging up the call.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">We can't transfer to the given destination. There was an error.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_ADD_PARTICIPANT</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">Adding a transfer participant failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to verify the transfer destination and retry. Check transfer destinations configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">We can't connect to the given destination. There was an error.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_CONNECT_PARTICIPANT</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">Connecting to the destination failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">
              <p>Ask the rep to verify the destination and retry.</p>
              <p style="margin-bottom:0;">Check destination configuration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">We can't join the participants. Try refreshing your browser, or ask your Salesforce admin for help.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_JOIN_PARTICIPANTS</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">Joining participants failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to refresh the browser. Investigate if persistent.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">We can't swap the participants. Try refreshing your browser, or ask your Salesforce admin for help.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_SWAP_PARTICIPANTS</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">Swapping between held/active participants failed.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to refresh the browser. Investigate if persistent.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">We can't transfer to the given address. Refresh your list of addresses and try again.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>INVALID_DESTINATION</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">The transfer destination or address is invalid.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to refresh the address list and retry the transfer. Verify transfer destination directory.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">Problem transferring to the given phone number. Try again with a valid phone number.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>INVALID_PHONE_NUMBER</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">The transfer phone number is invalid.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to select a valid number.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">Problem updating the given phone number. Try again with a valid phone number.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_UPDATE_PHONE_NUMBER</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">Updating a phone number failed because the number is invalid.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">Ask the rep to enter a valid number.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1074 ">We can't get the phone contacts, please try later.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1077 "><code>CAN_NOT_GET_PHONE_CONTACTS</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1080 ">The phone contacts/directory couldn't be retrieved.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1083 ">
              <p>Ask the rep to retry loading the phone contacts.</p>
              <p style="margin-bottom:0;">Verify directory configuration if persistent.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Dialing Rules and Outbound Restrictions Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.25%">
          <col style="width:18.75%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1289">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1292">Console Log Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1295">Why This Appears</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1298">Action to Take</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">This number is in a country you're not authorized to call.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>AREA_CODE_NOT_IN_DIALABLE_LIST</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">The destination country/area code isn't permitted. The number is outside the allowed dialable list.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">
              <p>Ask the rep to use an authorized number.</p>
              <p style="margin-bottom:0;">Adjust dialable country/area configuration if needed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">Enter a valid phone number.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>PHONE_NUMBER_NOT_VALID</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">The entered number is not valid.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">Ask the rep to enter a valid number.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">Enter a valid phone number, including the country code.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>PHONE_NUMBER_NOT_VALID_E164_FORMAT</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">The number isn't in E.164 format.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">Ask the rep to enter a number with a country code.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">You aren't authorized to make this call. Contact your admin to request the required permissions.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>UNAUTHORIZED_SERVICE_CALL</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">The rep lacks permission for this call.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">Grant required calling permissions to the rep.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">To make a new call, complete any active work. Then, try again.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>AGENT_AT_MAXIMUM_CAPACITY</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">The rep is at max concurrent work capacity but attempted a new call.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">Ask the rep to complete active work and then retry the call. Review capacity model if needed.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">The outbound call queue is misconfigured. Contact your Salesforce admin for help.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>OUTBOUND_QUEUE_MISCONFIGURED</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">The outbound queue isn't set up correctly.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">Fix outbound queue configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1289 ">You've exceeded the concurrent call limit. Complete your active calls before starting another one.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1292 "><code>CALL_THROTTLED</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1295 ">Concurrent call limit reached. There are too many simultaneous calls.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1298 ">Review concurrency limits if needed.</td>

          </tr>
        </tbody>
      </table>

## Supervisor and Call Monitoring Errors

   
| Error Message | Console Log Label | Why This Appears | Action to Take |
| --- | --- | --- | --- |
| We're having trouble with call monitoring right now. Try again or contact your Salesforce admin. | `CAN_NOT_SUPERVISE_CALL` | Starting call monitoring failed. | Ask the supervisor to retry monitoring the call. Investigate monitoring configuration if persistent. |
| We're having trouble with call monitoring right now. Try again or contact your Salesforce admin. | `CAN_NOT_DISCONNECT_SUPERVISOR` | The supervisor couldn't disconnect from monitoring. | Ask the supervisor to retry disconnecting from monitoring the call. Investigate if persistent. |
| You can't barge in to the call because of an error. Try again or contact your Salesforce admin. | `CAN_NOT_BARGE_IN_SUPERVISOR` | Barge-in during monitoring failed. | Ask the supervisor to retry barging into the call. Investigate if persistent. |

## Consent Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.25%">
          <col style="width:18.75%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1541">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1544">Console Log Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1547">Why This Appears</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57580e1550">Action to Take</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1541 ">We couldn't load the Voice connector. We're missing your consent that calls may be recorded and transcribed, and such calls, recordings and transcripts may be analyzed for quality or training purposes. Ask your Salesforce admin for help with code E-6002.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1544 "><code>GDPR_CONSENT_DECLINED</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1547 ">The connector won't load without recording and transcription consent. The rep declined or hasn't given consent.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1550 ">
              <p>Ask the rep to provide consent.</p>
              <p style="margin-bottom:0;">Review consent configuration/requirements.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1541 ">We couldn't load the Voice connector. There was an error opening GDPR consent modal. Ask your Salesforce admin for help with code E-6003.</td>

            <td data-label="Console Log Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1544 "><code>GDPR_CONSENT_MODAL_ERROR</code></td>

            <td data-label="Why This Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1547 ">The consent dialog failed to open, blocking the connector from loading.</td>

            <td data-label="Action to Take" class="slds-cell-wrap" style="vertical-align:top;" headers="d57580e1550 ">Ask the rep to refresh the browser. Investigate if persistent.</td>

          </tr>
        </tbody>
      </table>

## Informational Messages

These status notifications let reps know information without specific action required.

  
| Informational Message | Console Log Label | Why This Appears |
| --- | --- | --- |
| Pausing call recording. | `PAUSING_RECORDING` | Recording pause in progress. |
| Resuming call recording. | `RESUMING_RECORDING` | Recording resume in progress. |
| Agent settings were updated. | `AGENT_CONFIG_UPDATED` | Rep configuration was applied. |
| You've logged out of your phone system. To log in, refresh your browser. | `THIRD_PARTY_IDP_LOGOUT` | The rep was logged out at the identity provider (IdP). |

#### See Also

- [Troubleshoot Errors from Amazon Connect in Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_amazon_connect_errors_reference.htm&language=en_US)
- [Troubleshoot Error and Information Codes for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_troubleshoot_error_info_code.htm&language=en_US)