---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e57c56240f6e1bba4ddb6860aec63ee5b824f7047db26d7bcec78e56686988f
title: ContactLensConsumerFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-contactlensconsumerfunction.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensconsumerfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dc4da9bfbeeea1eb9e468f3b139fc2319ebfd6b7f7145e757dae364916a0ae8
products:
  - Service Cloud Voice
---

# ContactLensConsumerFunction Lambda Function

This Lambda function gets real-time transcripts and intelligence signals generated from Contact Lens for Amazon Connect and sends them to the ContactLensProcessorFunction Lambda function.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. This function is available in Service Cloud Voice contact center 9.0 and later versions. Starting in contact center version 11.1, we split this Lambda function into two by introducing the ContactLensProcessorFunction Lambda function to improve performance.

## Usage

This function performs these actions:

1.  Reads the transcripts generated from Contact Lens in real time and sends them to the [ContactLensProcessorFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction.md) Lambda function.
2.  Reads the conversation intelligence signals generated from Contact Lens in real time and sends them to the [ContactLensProcessorFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction.md) Lambda function.

This function supports inbound calls, transfer calls, outbound calls, and callback calls.

## See Also

- [Create Transcripts in Bulk](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-transcript-bulk.md)
- [ContactLensProcessorFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction.md)
