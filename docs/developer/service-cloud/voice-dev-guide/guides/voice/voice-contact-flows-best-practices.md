---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dda8acba1aaf7b7e66db427694873a4bd02884285b216d36e0dfe0b3c3684b15
title: Amazon Connect Flows Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-contact-flows-best-practices.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-flows-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f9f82700efb42027898ecded36e45acffb67ca51a157d5049b228a59b10e36d
products:
  - Service Cloud Voice
---

# Amazon Connect Flows Best Practices

Follow these best practices to ensure your Amazon Connect flows are configured optimally and correctly. If your environment isn’t set up correctly for voice resiliency, you may experience missing calls.

## Voice Resiliency

Voice resiliency ensures that the telephony system stays operational when the number of conversations is over limit or when certain background services are affected. See the [Voice Resiliency for Salesforce Voice](https://help.salesforce.com/s/articleView?language=en_US&id=000395549&type=1) knowledge article for more information about voice resiliency.

If you customized any of the following [Sample Voice flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows) in GitHub, verify they are configured to support voice resiliency:

-   Sample SCV Inbound Flow
-   Sample SCV Transfer Flow For Agent Transfers
-   Sample SCV Transfer Flow For Omni-Channel Transfers
-   Sample SCV Transfer Flow For Queue Transfers
-   Sample SCV Callback Subflow

To support voice resiliency, make sure the the inbound, transfer, and callback flows do the following if the Invoke AWS Lambda function block fails:

-   Routes the voice call to a rep or queue.
-   Doesn’t hang up/disconnect the call, even if a contact flow block errors out.

The [Sample SCV flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows) in GitHub for inbound, transfer, and callback flows are configured to support voice resiliency. Here’s an example from the Sample SCV Inbound Flow contact flow:

![Amazon Connect Sample Inbound Flow for voice resiliency](https://developer.salesforce.com/media/voice-dev-guide/voice_contact_flows_voice_resiliency.png)

