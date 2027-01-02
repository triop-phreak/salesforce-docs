---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d2d88306a6bad0e9e3318b8b4fa20af5e624d4c19c7bb960236ba1861a99a48
title: ContactLensProcessorFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-contactlensprocessorfunction.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f5510c88eb23d22ce3133c78608d890cd9e51355e0f8a33e9b27645fa6ced86
products:
  - Service Cloud Voice
---

# ContactLensProcessorFunction Lambda Function

This Lambda function processes real-time transcripts and intelligence signals generated from Contact Lens for Amazon Connect and sends them to Salesforce. This Lambda function is invoked by the ContactLensConsumerFunction Lambda function with the generated real-time transcripts and events.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. This function is available in Service Cloud Voice contact center 11.1 and later versions.

## Usage

This function performs these actions:

1.  Reads the transcripts sent from the [ContactLensConsumerFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensconsumerfunction.md) Lambda function in real time and sends the transcripts to Salesforce.
2.  Processes the transcripts using the [Create Transcripts in Bulk](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-transcript-bulk.md) (`/telephony/v1/voiceCalls/messages`) REST API.
3.  Processes the conversation intelligence signals sent from the [ContactLensConsumerFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensconsumerfunction.md) Lambda function in real time and sends the signals to Salesforce.

This function supports inbound calls, transfer calls, outbound calls, and callback calls.

- **[Increase Performance of the ContactLensProcessor Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction-increase-performance.md)**


    For contact center 11.1 and above, you can enable Contact Lens to use the AWS SSM Lambda extension to fetch keys from the parameter store. This extension increases the Lambda function’s performance. To use this enhancement, configure the ContactLensProcessor Lambda function by adding the AWS-Parameters-and-Secrets-Lambda-Extension layer and the USE_SSM_LAMBDA_EXTENSION environment variable for the Lambda function.

## See Also

- [Create Transcripts in Bulk](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-transcript-bulk.md)
- [ContactLensConsumerFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensconsumerfunction.md)

- [Increase Performance of the ContactLensProcessor Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction-increase-performance.md)
