---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a38ce6402bc9f59112899e61102b398d2b0d0f3f975dcbd6a867d2fa522c5733
title: Enable Contact Lens and Transcription in an Existing Contact Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-contact-lens-in-existing-flow.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens-in-existing-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 870356f83111cf3cf6801be94c9c2b0980be7e3a8824bd316453598c6804453b
products:
  - Service Cloud Voice
---

# Enable Contact Lens and Transcription in an Existing Contact Flow

You can enable Contact Lens and real-time transcription in contact flows that you already created. To enable Contact Lens and transcription in an existing contact flow, add the recording block to the flow and enable real-time and post-call analytics.

|||
|-|-|
|**Ease of Implementation**|Medium|
|**Estimated Time to Implement**|45 minutes|

## Prerequisites

To run through this example, update your contact center to the latest version. To get the latest version of these contact flows, see [Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5). If you don’t update your contact center, you can have older versions of the contact flows with different names.

## Add the Recording Block

Add the “Set recording and analytics behavior” recording block to the inbound, outbound, and transfer contact flows. In the block, select **Real-Time and post-call analytics in the block**.

Newer versions of the sample contact flows already have this recording block. If it’s already added to your contact flows, you don’t have to add it again.

Older versions of the sample contact flows use transcription with Amazon Transcribe. To use transcription with Contact Lens instead, remove the Invoke AWS Lambda function block that contains the kvsConsumerTrigger Lambda function and replace it with this recording block with the option enabled.

**tip:** To learn how to set the Contact Lens options, view the settings for this block in the latest, packaged contact flows, which are available in [GitHub](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows).

![The Set Recording and Analytics Behavior block is before the Transfer to Agent block in the Sample SCV Agent Transfer with Transcription Using Contact Lens contact flow.](https://developer.salesforce.com/media/voice-dev-guide/voice_contact_flow_with_contact_lens.png)

**See Also**  


-   [kvsConsumerTrigger Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.md)
-   [Amazon Connect Flows](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-flows.md)
-   [*Salesforce Help:* Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5)
-   [*Amazon Documentation:* Contact Lens for Amazon Connect](https://aws.amazon.com/connect/contact-lens/)

