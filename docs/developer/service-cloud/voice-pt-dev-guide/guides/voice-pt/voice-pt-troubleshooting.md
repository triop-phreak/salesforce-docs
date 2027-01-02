---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8acf77197b791420bdc24b516031cba369f998fcff88cd154d5796ad269b3fd3
title: Salesforce Voice with Partner Telephony Troubleshooting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fa9064d216921af64a888bc773505921b5577685780b1a83161e2f4a8dc8de8
products:
  - Service Cloud Voice
---



# Salesforce Voice with Partner Telephony Troubleshooting

Review tips for troubleshooting common problems.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

## Omni-Channel Doesn't Show AgentWork to Accept or Reject Incoming Call

**Issues you might see:**

- Omni-Channel widget doesn’t show the AgentWork user interface (UI) to accept or reject the call.
- Omni-Channel user interface (UI) goes blank on incoming call.

**Possible causes:**

- AgentWork creation failed. Check your connector CALL_STARTED event payload and verify that you don’t have invalid data. Also, check that the rep is online with the correct Omni-Channel status for the assigned phone channel.
- Salesforce Omni-Channel has a service disruption, which prevents pushing AgentWork from the server to the rep console UI. Check Omni-Channel service status at [trust.salesforce.com](https://trust.salesforce.com). To verify that AgentWork has been created successfully, refresh the page. Omni-Channel will load the AgentWork and allow the rep to accept or decline the call.

## Omni-Channel Shows Duplicate Calls

**Issues you could see:**

- Omni-Channel lists the same call more than once.

**Possible causes:**

- The connector isn’t implemented properly. Your integration is sending more than one CALL_STARTED event for a single call.

## The Connector Doesn’t Load Successfully

**Issues you might see:**

- Omni-Channel widget doesn’t show the phone control panel.
- Log in failed in Omni-Channel widget.

**Possible causes:**

- Your org doesn’t have the proper licenses to allow you to use the Salesforce Voice Partner Telephony product.
- The rep isn’t assigned to the required permission set.
- The rep isn’t added to the Contact Center.
- The adapter URL isn’t configured correctly in your Contact Center.

  - To find out the adapter URL of your Contact Center, you can use any Salesforce public API to read the CallCenter object.
  - The adapter URL in the Contact Center gets inserted from the value in the [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) record. When you import the Contact Center XML file in Setup, it points to the developer name of the ConversationVendorInfo record.

- The adapter URL isn’t accessible.
- The microphone isn’t allowed and enabled in the browser.
- Cross-origin resource sharing (CORS)-related issue. The connector is loaded in an iframe. You can try to set up CORS for your host in Salesforce Setup.

## Partner Telephony Setup Node Doesn’t Display

**Issues you might see:**

- You can't find the Partner Telephony Setup node in Salesforce Setup.
- You can’t find the Partner Telephony Contact Center List View node in Salesforce Setup.

**Possible causes:**

- Your org doesn’t have the proper licenses to allow you to use the Salesforce Voice with Partner Telephony product.
- Salesforce Voice with Partner Telephony product isn’t turned on.

  - If Voice for Partner Telephony isn’t enabled in the org, the Partner Telephony Contact Center node that shows the Contact Center list view doesn’t appear in the Salesforce Setup.

## Phone Control Fails

**Issues you might see:**

- Some of the phone controls aren’t working (for example, accept a call, hold a call, transfer a call).
- Seeing error message or warnings in the Service Console.

**Possible causes:**

- The connector API isn’t implemented properly.

**Troubleshooting tips:**

- Open the browser developer console and look for errors. Pay attention to the log messages that start with `[sdk]` or `[connector]`.
- Enable the Debug mode in Salesforce to see non-minified JavaScript code in the browser developer console.
- Use the remote simulator to compare the API parameters and responses between the demo connector and your connector implementation.
- For the demo connector version Summer ’26 and later, storage data isn’t in browser localStorage. Use a REST API to query storage state and inspect the connector configuration. See the Debug the Demo Connector section in [Use the Demo Connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md) for more information.

## Download Connector Logs

Partners can log messages from their connector and then download these logged messages as a text file.

See [Download Connector Logs](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-connector-logs.md).
