---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d5856f5990b1edf2d1c0b2a4910186990ff84450d3e4dad404f0f74f85b8c14
title: Set Up Call Transcription with Amazon Transcribe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-call-transcription-with-amazon-transcribe-setup.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-call-transcription-with-amazon-transcribe-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae7fde8b583f8704d55aafa874d3abcab0c09bf1cc00088078ee0259ab0c475b
products:
  - Service Cloud Voice
---

# Set Up Call Transcription with Amazon Transcribe

To set up real-time call transcription with Amazon Transcribe, configure the Amazon Connect contact flow to invoke the kvsConsumerTrigger Lambda function, and verify the Amazon AWS region and service quota settings.

| Required Editions                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                  |
| Available in: **Enterprise** and **Unlimited** Editions                                                                                                                                             |
| Available in: Sales Cloud, Service Cloud, and Government Cloud as an add-on license. Government Cloud is supported only on Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect. |

|                                 |            |
| ------------------------------- | ---------- |
| **Ease of Implementation**      | Medium     |
| **Estimated Time to Implement** | 20 minutes |

1.  Configure the Amazon Connect contact flow to invoke the `kvsConsumerTrigger` Lambda function.

    If you need help with building a contact flow with this function, use one of these packaged contact flows that already have the `kvsConsumerTrigger` Lambda function set up.

    - Sample SCV Agent Whisper Flow for Amazon Transcribe
    - Sample SCV Outbound Flow With Transcription Using Amazon Transcribe
      To get the latest versions of these contact flows, see [Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5).

2.  Select an AWS region where Amazon Transcribe is available that is closest to where your contact center is located geographically. By default, the region for the transcription Lambda function is set to _us-west-2_, which is the Amazon Transcribe data center in Oregon. For best performance, select the AWS region that's closest to your contact center. For information about AWS regions that support Amazon Connect, see the [AWS Regional Services](https://aws.amazon.com/about-aws/global-infrastructure/regional-product-services/) topic in the AWS documentation.
3.  If your organization streams many call transcriptions at the same time, ask AWS to increase the default service quota for concurrent transcription jobs for Amazon Transcribe. See [Increase Amazon Service Quota](https://help.salesforce.com/s/articleView?id=service.voice_setup_aws_service_quotas.htm&type=5).
