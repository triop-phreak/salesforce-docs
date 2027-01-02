---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3967a4a7389173c834412fb1aa8bc98d68e108c90fa3d0a3c580e1a4967ec382
title: Endpoints, Methods, and Objects for Asynchronous Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/asynchronous_processing_support.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c5d4e809b9c91af6bbcfa4d737241c1bec85fd8096d2d7e586e0d9dffbeaf83
products:
  - Marketing Cloud Engagement
---
# Endpoints, Methods, and Objects for Asynchronous Processing

Make sure the endpoints, methods, and objects you use support asynchronous processing.

## SOAP API with Your Tenant's Endpoints

All instances: `https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com`

## Methods

These methods support asynchronous processing.

- Create, passing a properly configured CreateOptions object
- Update, passing a properly configured UpdateOptions object
- Delete, passing a properly configured DeleteOptions object
- Perform, passing a properly configured PerformOptions object

## Objects

All objects available in the WSDL can be processed asynchronously. Use CustomerKey or SubscriberKey instead of ID or ObjectID for objects that you include in a conversation.

These objects have full CRUD Support with CustomerKey or SubscriberKey.

- TriggeredSendDefinition
- ImportDefinition
- EmailSendDefinition
- SubscriberKey
- DataExtension

These objects are commonly used for asynchronous processing.

- TriggeredSend
- SMSTriggeredSend
- VoiceTriggeredSend
- DataExtensionObject

## Related Items

- [Your Subdomain and Your Tenant's Endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.md)
