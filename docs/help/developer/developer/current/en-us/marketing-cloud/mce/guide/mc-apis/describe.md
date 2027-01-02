---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2a46b7d10e0836e33a00103713689d1b00cf5265bf831e88bb02e02a029ea59
title: Describe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/describe.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/describe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae2e6ada29ab07b44eba660eb58fb1175ddb43763fa00b775ededc2dcd41c8ca
products:
  - Marketing Cloud Engagement
---
# Describe

Get information about the metadata associated with an object.

This method supports a request for object metadata in the form of an `ObjectDefinitionRequest` object and returns an `ObjectDefinition` object.

## Parameters

| Name               | Data Type                                                    | Description                                     |
| ------------------ | ------------------------------------------------------------ | ----------------------------------------------- |
| `DescribeRequests` | [ObjectDefinitionRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/objectdefinitionrequest.md) object | A collection of requests to describe objects.   |
| `RequestID`        | String                                                       | A unique identifier for the request.            |
| `ObjectDefinition` | [ObjectDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/objectdefinition.md) object               | An object that contains the requested metadata. |

## Related Items

- [Describe a Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/describing_a_subscriber.md)
