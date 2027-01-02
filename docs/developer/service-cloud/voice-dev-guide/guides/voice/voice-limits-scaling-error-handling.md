---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e31ea5ba54e8abf897e021d2bccf94e30139d4aeac1158dce634e96ad4cfdf4e
title: Salesforce Voice Best Practices for Error Handling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-limits-scaling-error-handling.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-limits-scaling-error-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d54b445e558215b234fa85d77f89cfe31c29f9e41be847c8c8903b1023d57ec
products:
  - Service Cloud Voice
---

# Salesforce Voice Best Practices for Error Handling

To ensure service availability and an optimal customer experience, follow these best practices for managing throughput limits and errors.

-   **[Monitor Transcription-Related Limit Errors](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-limits-scaling-transcription-errors.md)**  


    When your org exceeds the transcription limit, utterances are no longer transcribed. Track when your org hits the transcription limit by using a custom field on the VoiceCall object.

-   **[Monitor VoiceCall Limit Errors](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-limits-scaling-voicecall-errors.md)**  


    When your org exceeds the limit for the maximum number of concurrent calls, the system can’t create VoiceCall records. Track when your org hits the concurrent call limit or the phone calls initiated per second limit by checking output of the InvokeTelephonyIntegrationApi Lambda function.


