---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15bbaabf44f23867c9f7caee0aa888ebb9742b5eacdc60fb9d2583d329ca1f6c
title: Handling Missed Calls and Call Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-handled-missed-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-handled-missed-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dab8fb4a00508a20cb8f3a2e13a7c3007adce873e78db9b49392fe1119b5b703
products:
  - Service Cloud Voice
---

# Handling Missed Calls and Call Errors

Voice calls can end when a rep misses the call, when the user ends the call mid-conversation, or when the call is in an error state. This topic explains how missed voice calls, including inbound, outbound, transfer, and callback calls, and call errors are handled.

The base connector automatically sends the `HANGUP` event in these end call scenarios, so you must not send a `HANGUP` event to prevent duplicate events from causing softphone issues.

-   The rep hangs up the call using the **End Call** button. The base connector implementation for this scenario is:

    ```nolang
    case constants.VOICE_MESSAGE_TYPE.END_CALL:
                try {
                    const telephonyConnector = await vendorConnector.getTelephonyConnector();
                    const payload = await telephonyConnector.endCall(message.data.call, message.data.agentStatus);
                    Validator.validateClassObject(payload, HangupResult);
                    const activeCallsResult = await telephonyConnector.getActiveCalls();
                    Validator.validateClassObject(activeCallsResult, ActiveCallsResult);
                    const activeCalls = activeCallsResult.activeCalls;
                    const { calls } = payload;
                    // After end call returns from vendor side,
                    // if the call is a consult, fire HANGUP
                    // else if no more active calls, fire HANGUP, otherwise, fire PARTICIPANT_REMOVED
                    if (calls.length > 0 && calls[0] && calls[0].callType === constants.CALL_TYPE.CONSULT) {
                        dispatchEvent(constants.VOICE_EVENT_TYPE.HANGUP, calls[0]);
                    } else if (activeCalls.length === 0) {
                        dispatchEvent(constants.VOICE_EVENT_TYPE.HANGUP, calls);
                    } else {
                        dispatchEvent(constants.VOICE_EVENT_TYPE.PARTICIPANT_REMOVED, calls.length > 0 && calls[0]);
                    }
                } catch (e) {
                    if (e instanceof CustomError) {
                        dispatchCustomError(e, constants.VOICE_MESSAGE_TYPE.END_CALL);
                    } else {
                        dispatchError(constants.VOICE_ERROR_TYPE.CAN_NOT_END_THE_CALL, e, constants.VOICE_MESSAGE_TYPE.END_CALL);
                    }
                }
    ```

-   Rep declines the call. The base connector implementation for this scenario is:

    ```nolang
    case constants.VOICE_MESSAGE_TYPE.DECLINE_CALL:
                try {
                    const telephonyConnector = await vendorConnector.getTelephonyConnector();
                    const payload =  await telephonyConnector.declineCall(message.data.call);
                    Validator.validateClassObject(payload, CallResult);
                    const { call } = payload;
                    dispatchEvent(constants.VOICE_EVENT_TYPE.HANGUP, call);
                } catch (e) {
                    if (e instanceof CustomError) {
                        dispatchCustomError(e, constants.VOICE_MESSAGE_TYPE.DECLINE_CALL);
                    } else {
                        dispatchError(constants.VOICE_ERROR_TYPE.CAN_NOT_DECLINE_THE_CALL, e, constants.VOICE_MESSAGE_TYPE.DECLINE_CALL);
                    }
                }
    ```

-   Rep blind transfers the call. The base connector implementation for this scenario is:

    ```nolang
    case constants.VOICE_MESSAGE_TYPE.ADD_PARTICIPANT:
                try {
                    const telephonyConnector = await vendorConnector.getTelephonyConnector();
                    const payload = await telephonyConnector.addParticipant(new Contact(message.data.contact), message.data.call, message.data.isBlindTransfer);
                    publishEvent({ eventType: constants.VOICE_EVENT_TYPE.PARTICIPANT_ADDED, payload });
                    if (message.data.isBlindTransfer) {
                        dispatchEvent(constants.VOICE_EVENT_TYPE.HANGUP, message.data.call);
                    }
                }
    ```


You must raise a `HANGUP` event using the `publishEvent()` method in these scenarios:

-   User ends the call: The user disconnects the call from their end in the middle of conversation.
-   Missed call: The call rings but the rep doesn't answer before it times out.
-   Call error: The call fails due to a network issue, system error, or other failure unrelated to rep action.

For missed, or failed calls, you must configure the connector to:

-   Raise a `HANGUP` event type with `call.reason` set to error in the Connector API `publishEvent()` method.
-   Set `call.closeCallOnError` to false to keep the conversation open and leave the voice call in a "new" state. Don't set `call.closeCallOnError` to true unless you want to close the conversation and mark the voice call as completed.

For the end call scenario in which the user disconnects the call mid-conversation, you must configure the connector to raise a `HANGUP` event type with `call.reason` set to `ended` in the Connector API `publishEvent()` method to mark the voice call as completed.

For missed, or failed calls, also set the following for inbound or callback calls:

-   When a rep misses a call, set `call.agentStatus` to `MissedCallAgent`.
-   When a call fails due to the rep, set `call.agentStatus` to `FailedConnectAgent`.
-   When a call fails due to any reason that's unrelated to the rep, set `call.agentStatus` to `FailedConnectCustomer`.

To set the rep's status automatically when the call is declined, go to **Setup | Presence Configuration Settings | Update Status on Decline**, and choose a presence status for when the rep declines a work item.

To set the rep's status automatically when the call is missed or if there's any error that isn't due to call declined, go to **Setup | Presence Configuration Settings | Update Status on Push Time-Out** and choose a presence status.

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

-   [*Service Cloud Connector API Reference*: Get Started with the Service Cloud Connector API](https://developer.salesforce.com/docs/service/service-connector-api/guide/service-connector-api-get-started.html)

-   [*Service Cloud Connector API Reference*: publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html)
-   [*Service Cloud Connector API Reference*: CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.html)
-   [*Service Cloud Connector API Reference*: PhoneCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecall.html)

