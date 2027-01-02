---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96e4786ee968da3a69052a4096f8981d2b375f19b15de67e0820aba77853add2
title: Ensure Correct Delivery of Voicemails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-pt-voicemail-subflow.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-pt-voicemail-subflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 306dd9809c184cea21aedda4e8fc667892c0092c2584bd9e8f0e649608d1d569
products:
  - Service Cloud Voice
---

# Ensure Correct Delivery of Voicemails

If you have voicemail enabled but voicemails aren't being delivered to the reps, update your Voicemail subflow to ensure the callOrigin field in the VoiceCall record is updated in time. For voicemails, the value of the callOrigin field must be Voicemail. You can update the Voicemail subflow to add a block to invoke the Lambda to call the SF REST API to make sure that the callOrigin field is updated in time, and voicemails are correctly delivered to the reps.

| applies to these telephony models  |
| ---------------------------------- |
| Salesforce Voice with Amazon Connect |
| Salesforce Voice with Partner Telephony from Amazon Connect   |

Before using the `InvokeSalesforceRestApiFunction` Lambda function, you must have OAuth authentication set up. To set up or modify authentication, see [Salesforce Voice Authentication When Using InvokeSalesforceRestApiFunction](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lambda_auth.htm).

To ensure voicemails are delivered to reps, add the `InvokeSalesforceRestApiFunction` Lambda function to the Voicemail subflow, and configure the Lambda function to include the `callOrigin` destination key. Once configured, every time the Voicemail subflow is triggered, it invokes the Lambda function, which updates the `callOrigin` field to `Voicemail` in the `VoiceCall` record.

**important:** Perform these steps only if the voicemails aren’t correctly delivered to the reps.

To configure the Voicemail subflow to ensure voicemails are delivered to reps:

1.  [Set up or modify OAuth](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lambda_auth.htm).

2.  In the sample SCV Voicemail Subflow, add the Invoke AWS Lambda function block to invoke the SF REST API. Add the Lambda block between the Play prompt and Set contact attributes blocks in your contact flow. ![Voice subflow](https://developer.salesforce.com/media/voice-dev-guide/voice_voicemail_flow.png)

3.  Configure the `InvokeSalesforceRestApiFunction` Lambda Function to update the value of the `callOrigin` destination key as `Voicemail`. Add a Set contact attributes flow block to the flow, making sure it appears before the Invoke AWS Lambda function block.

4.  Add the following attributes to the Set contact attributes flow block:


    -   Namespace: `External`
    -   Key: `voiceCallId`![Add attributes](https://developer.salesforce.com/media/voice-dev-guide/voice_voicemail_field.png)

5.  Click **Save**.

This makes sure that every time the voicemail subflow is triggered, it invokes the Lambda function to update the `callOrigin` field to `Voicemail` in the `VoiceCall` record.

An example flow is available in the [Github](https://github.com/service-cloud-voice/examples-from-doc/blob/main/ContactFlows/Sample%20SCV%20Voicemail%20Subflow).
