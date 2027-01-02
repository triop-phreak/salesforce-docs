---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02b34d98b79b55cfea01e5b9ba206255385de42dd6bb9faba2dac2da69b95663
title: ObjectDefinitionRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/objectdefinitionrequest.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/objectdefinitionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f14ddea7aec25ea681654f16ff2dd97c802459d111affdb76d5f40fec5a0b44
products:
  - Marketing Cloud Engagement
---
# ObjectDefinitionRequest

Defines the request for object metadata using a Describe request.

## Properties

| Name         | Data Type                      | Description                                                                         |
| ------------ | ------------------------------ | ----------------------------------------------------------------------------------- |
| `Client`     | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object | Specifies the account ownership and context of an object.                           |
| `ObjectType` | String                         | Specifies whether the object is a List, Subscriber, Email, or other type of object. |

## Related Items

[Get the Fields Available for Retrieval](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting_the_fields_available_for_retrieval.md "Getting_the_Fields_Available_for_Retrieval")
