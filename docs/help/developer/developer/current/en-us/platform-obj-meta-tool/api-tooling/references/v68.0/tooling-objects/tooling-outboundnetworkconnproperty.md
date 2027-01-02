---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 394ffcc6f133805006ec0707ab10cfa9be2803803733152faabc1f283ed51604
title: OutboundNetworkConnProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-outboundnetworkconnproperty.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-outboundnetworkconnproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9158d4c0235b56159d552b793bdd7d5112b3313538ce9907193687b1f54c7088
products:
  - Salesforce Platform
---
# OutboundNetworkConnProperty

Represents a name-value pair that describes the properties of the outbound network connection.

## Version

Introduced in API version 49.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### OutboundNetworkConnectionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the corresponding OutboundNetworkConnection.
- **Relationship name:** OutboundNetworkConnection
- **Relationship type:** masterdetail
- **Refers to:** [OutboundNetworkConnection](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-outboundnetworkconnection.html)

### PropertyName

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The name of a property used to establish to an OutboundNetworkConnection.

Enumerated values `DataCloudPrivateNetwork*` are reserved for internal use.
- **Possible values:**
  - **Region** — Region — The region in which the VPC is hosted.
  - **AwsVpcEndpointId** — AwsVpcEndpointId — The unique endpoint ID provided by Salesforce after an outbound AwsPrivateLink is created.
  - **AwsVpcEndpointServiceName** — AwsVpcEndpointServiceName — The name of the customer’s endpoint service running in an AWS VPC that’s used for private connections with Salesforce.
  - **DataCloudPrivateNetworkUrl** — DataCloudPrivateNetworkUrl
  - **DataCloudPrivateNetworkProvider** — DataCloudPrivateNetworkProvider
  - **DataCloudPrivateNetworkFunctionalDomain** — DataCloudPrivateNetworkFunctionalDomain
  - **DataCloudPrivateNetworkFalconInstance** — DataCloudPrivateNetworkFalconInstance
  - **DataCloudPrivateNetworkCustomUrls** — DataCloudPrivateNetworkCustomUrls
  - **DataCloudPrivateNetworkAwsVpcEndpointId** — DataCloudPrivateNetworkAwsVpcEndpointId
  - **DataCloudPrivateNetworkAwsVpcEndpointServiceName** — DataCloudPrivateNetworkAwsVpcEndpointServiceName
  - **DataCloudPrivateNetworkDefaultUrl** — DataCloudPrivateNetworkDefaultUrl
  - **DataCloudPrivateNetworkStatusCode** — DataCloudPrivateNetworkStatusCode
  - **DataCloudPrivateConnectDcVpcEndpointId** — DataCloudPrivateConnectDcVpcEndpointId
  - **DataCloudPrivateConnectDcDnsName** — DataCloudPrivateConnectDcDnsName
  - **TargetCloudProvider** — TargetCloudProvider
  - **PNRSubType** — PNRSubType
  - **EndpointServiceVariant** — EndpointServiceVariant
  - **AssociatedPNRId** — AssociatedPNRId
  - **AzureResourceId** — AzureResourceId

### PropertyValue

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The value of `PropertyName` For example, the `PropertyValue` of `Region` might be `us-west-2.`

