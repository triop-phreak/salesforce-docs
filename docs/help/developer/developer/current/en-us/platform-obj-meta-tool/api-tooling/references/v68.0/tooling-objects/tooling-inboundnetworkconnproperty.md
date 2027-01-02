---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91810bec2102a7f78ad178bbf7daa39aa15703200066d670af25f7b90689d33e
title: InboundNetworkConnProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-inboundnetworkconnproperty.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-inboundnetworkconnproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a35994f9e3f7c62265d15d05b0e49c5d9a8fe641f7c04686624c0fbf7b4d76
products:
  - Salesforce Platform
---
# InboundNetworkConnProperty

Represents a name-value pair that describes the properties of the inbound network connection.

## Version

Introduced in API version 49.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### InboundNetworkConnectionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the corresponding [InboundNetworkConnection](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-inboundnetworkconnection.md).
- **Relationship name:** InboundNetworkConnection
- **Relationship type:** masterdetail
- **Refers to:** [InboundNetworkConnection](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-inboundnetworkconnection.html)

### PropertyName

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The name of a property used to establish an InboundNetworkConnection.
- **Possible values:**
  - **Region** — Region — The region in which the VPC is hosted.
  - **AwsVpcEndpointId** — AwsVpcEndpointId — The unique endpoint ID for connections to an AWS Virtual Private Cloud (VPC).
  - **SourceIpRanges** — SourceIpRanges — The ranges of source IP address allocated to this inbound connection by the Salesforce-managed VPC in your cloud provider.

### PropertyValue

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The value of the PropertyName. An example of the `PropertyValue` of `Region` is `us-west-2`.

The `PropertyValue` of `SourceIpRanges` is a JSON string that lists the start and end IP address for each range. This example shows two IP address ranges.

```
[
 {
 "startIp":"10.10.10.0",
 "endIp":"10.10.10.3"
 },
 {
 "startIp":"100.100.100.0",
 "endIp":"100.100.100.15"
 }
]
```

