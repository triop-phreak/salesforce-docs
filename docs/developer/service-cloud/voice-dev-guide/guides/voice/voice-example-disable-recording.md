---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c843cdd21e816e3e84c187c52fe5f96dec7341584471ba1be4c28641bc0bfdc
title: Disable Call Recording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-disable-recording.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-disable-recording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f986575eed41d31ba20b9fb1a16d943702f151de79478f571cbaf2187aa4ace
products:
  - Service Cloud Voice
---

# Disable Call Recording

Configure an Amazon Connect flow to disable recording for a voice call.

There are times when you don’t want to record a voice call. Follow these steps to disable call recording and to disable the Recording control for reps in the Omni-Channel widget. With the Recording control disabled, reps understand that the call isn’t recorded and aren’t able to toggle recording on or off.

This configuration applies to these telephony models:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

This feature is available in Spring ’24 and later releases.

This example explains how to configure a sample flow to disable call recording for a voice call that goes through the flow.

To run through this example:

- You must be an AWS admin with the ability to create flows in Amazon Connect.
- You must be a Salesforce admin.

To configure a flow so that voice calls aren’t recorded:

1.  From the Amazon Connect console, select **Routing \> Flows**.

2.  Select the name of the flow.

3.  If the flow has a Set recording and analytics behavior block, confirm that **Call recording** is set to **Off**.

4.  Add a Set contact attributes flow block to the flow, or edit an existing Set contact attributes block.

5.  Add these attributes to the Set contact attributes flow block:


    -   Namespace: User defined
    -   Key: callRecordingDisabled
    -   Select **Set manually** and set the value to `true`.

6.  Save your changes.

    Whenever a call comes in through this flow, the voice call isn’t recorded, and the Omni-Channel widget accurately reflects the recording state.

    ![Recording turned off in Omni-Channel](https://developer.salesforce.com/media/voice-dev-guide/voice-examples-recording-disabled-omni.png)
