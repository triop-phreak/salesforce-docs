---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18c91fb06db503d4a3ee3c44078d50c216c8b6630dc094ab82a5f833fb3fa9c5
title: Replay Active Calls on Refresh
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-replay-active-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-replay-active-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 112ba8b20aa7d062514c64605feb139a9261905ebee23fda613b245d7ffb45b9
products:
  - Service Cloud Voice
---

# Replay Active Calls on Refresh

When a rep refreshes the Salesforce page in the middle of a call, `getActiveCalls()` is called to restore the state of the VoiceCall record page and to attempt to replay the call with the same payload.

**note:** This section assumes that you’ve implemented the [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getactivecalls.html) API in the connector.

For example, if an active call is refreshed while it’s connected, a CALL_CONNECTED event is replayed with the same call. If an active call is refreshed while it’s ringing, a CALL_STARTED event is replayed with the same call.

The `getActiveCalls()` method is implemented in the [demo connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md) using JS local storage, but it’s best that you implement it on the server side rather than in local storage. We recommend storing the active calls in a server-side database as soon as a call starts, and updating the database on subsequent events. This way, Salesforce receives the most current data when `getActiveCalls()` is called.

In case you want to replay the calls yourself, we recommend that you set the `isReplayable` field in `callInfo` attribute of the call object to `false` so that the base connector doesn’t replay the calls when the rep becomes available.

```nolang
getActiveCalls() {
   // Get the current calls in progress
   const callsInProgress = getCallsInProgress();

   // Create active calls and set isReplayable to false
    const activeCalls = callsInProgress.map((call) => {
        call.callInfo = new CallInfo({ isReplayable: false });
        return new PhoneCall(call);
    });

    // Return the active calls back in ActiveCallsResult
    const activeCallsResult = new ActiveCallsResult({ activeCalls });
    return activeCallsResult;
}
```

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

-   [*Service Cloud Connector API Reference*: getActiveCalls](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getactivecalls.html)

