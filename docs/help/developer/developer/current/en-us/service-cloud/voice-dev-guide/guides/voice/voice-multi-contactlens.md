---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a1399415e09c02f03f085260da1800377b4ab3b65dc342f5ceb6b39f4041772
title: MultiorgContactLensConsumerFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-multi-contactlens.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-multi-contactlens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 502b43ef2ea927f0a455fe462d8a52ce28dfb44fe8cda72408c3ece635117c4c
products:
  - Service Cloud Voice
---

# MultiorgContactLensConsumerFunction Lambda Function

This Lambda function gets real-time transcripts and intelligence signals generated from Contact Lens for Amazon Connect and sends them to the ContactLensProcessorFunction Lambda function.

Applies to this telephony model.

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect through XML import)

## Configuration

This Lambda is installed with the Service Cloud Voice contact center version 19.0 and later versions. This Lambda function is created in your AWS account, when you execute the CloudFormation template to set up multi-org.

## Usage

This function reads the SecretName from a cache using the contactID.
