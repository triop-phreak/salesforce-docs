---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5b8fbf879afa698d0ac0fb22d45596b67cbc5c1d0282ac5435875e0657b8a2b
title: HandleContactEventsFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-handlecontactevents.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-handlecontactevents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 668f97d79c1ca613f1094ced394e685f8956d0ea9c2997a58796a8dd95bd61c3
products:
  - Service Cloud Voice
---

# HandleContactEventsFunction Lambda Function

This Lambda function handles the disconnect event for a missed or abandoned call and ensures that the PendingServiceRouting (PSR) record is cleaned up in Salesforce. This function is automatically invoked by an Amazon EventBridge rule after a disconnect. You don’t need to call this function manually.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. This Lambda is installed with Service Cloud Voice contact center version 8.0 or later. See [Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5) for more details. No additional configuration is necessary. See a [sample version of the invokeTelephonyIntegrationApi Lambda function](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/invokeTelephonyIntegrationApi) in GitHub.

## Usage

You don’t need to call this function manually.

This function calls the [InvokeTelephonyIntegrationApiFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invoketelephonyintegration.md) Lambda function using the `cancelOmniFlowExecution` method. This method cancels the the Omni-Channel flow and calls the [Clear Routing](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-clear-routing.md) REST API to clear the PendingServiceRouting (PSR) record.
