---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85c37949bd169af93a253a0f807bce776ba32298148174770c2931bd309e4a1d
title: Monitor Transcription-Related Limit Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-limits-scaling-transcription-errors.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-limits-scaling-transcription-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b40431f863b91421a1abaed4347217ce2eced6c603da46994dcf611de62859b
products:
  - Service Cloud Voice
---

# Monitor Transcription-Related Limit Errors

When your org exceeds the transcription limit, utterances are no longer transcribed. Track when your org hits the transcription limit by using a custom field on the VoiceCall object.

When your org hits the transcription limit during a call, the kvsTranscriber Lambda function creates a contact attribute named sf_realtime_transcription_status__c and sets its value to the limit error message. When the call ends, the CTRDataSync Lambda function passes this value to Salesforce, updating the custom field on the affected VoiceCall record for the call where the transcription exceeded the limit. If the custom field on the VoiceCall record is populated, it means that the org exceeded the limit during that call. You can look at VoiceCall records or create a custom report to aggregate the data.

1.  In Salesforce, create a custom field called `sf_realtime_transcription_status__c` on the VoiceCall object.
2.  Add the custom field to the VoiceCall record page layout.
3.  Create a custom report that pulls records where the `sf_realtime_transcription_status__c` field value is populated to see which calls were impacted by the transcription limit.

**important:** If you change the name of the custom field to a different value than `sf_realtime_transcription_status__c`, you must manually modify both [kvsTranscriber](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvstranscriber.md) and [CTRDataSync](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-ctrdatasyncfunction.md) Lambda functions to accept the new name.

