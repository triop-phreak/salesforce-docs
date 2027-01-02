---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d269ac73164e6e99d18d1bce955b9480b82912f6a2cb24962d0e770813524e2e
title: OutboundNetworkConnection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-outboundnetworkconnection.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-outboundnetworkconnection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3fd81fab3c1d810615a0e7612be1187f861c166d6b8ef31e987f74abf306cf5
products:
  - Salesforce Platform
---
# OutboundNetworkConnection

Represents a private connection between a Salesforce org and a third-party data service. The connection is outbound because the callouts are going *out* of Salesforce.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OutboundNetworkConnection components have the suffix `.outboundNetworkConnection` and are stored in the `outboundNetworkConnections` folder.

## Version

Introduced in API version 49.0.

## Fields

### connectionType

- **Type:** ExternalConnectionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the cloud provider of the connection.
- **Possible values:**
  - **AwsPrivateLink**
  - **DataCloudPrivateConnection** — (Reserved for internal use)

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the connection. Maximum of 255 characters.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Specifies whether the connection is active (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly label for the connection.

### outboundNetworkConnProperties

- **Type:** [OutboundNetworkConnProperty[]](#outboundnetworkconnproperty-type)
- **Required:** No
- **Description:** Name-value pairs that describe the properties of an outbound network connection. Specify a name-value pair for each of the properties.

### status

- **Type:** ExternalConnectionStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Connection status. The connection is initially Unprovisioned and moves through the other statuses automatically after an admin performs a Provision, Sync, or Teardown action.
- **Possible values:**
  - **Unprovisioned**
  - **Allocation**
  - **PendingAcceptance**
  - **PendingActivation**
  - **RejectedRemotely**
  - **DeletedRemotely**
  - **TeardownInProgress**
  - **Ready**

## OutboundNetworkConnProperty Type

Represents a name-value pair that describes the properties of an outbound network connection.

### Fields

#### propertyName

- **Type:** OutboundConnPropertyName (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The name of a property used to establish to an OutboundNetworkConnection. Enumerated values `DataCloudPrivateNetwork*` are reserved for internal use.
- **Possible values:**
  - **AwsVpcEndpointId** — The unique endpoint ID provided by Salesforce after an outbound AwsPrivateLink is created. The value is read-only when the `status` is `Ready`.
  - **AwsVpcEndpointServiceName** — The name of the customer’s endpoint service running in an AWS VPC that’s used for private connections with Salesforce.
  - **Region** — The region in which the VPC is hosted.

#### propertyValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value of OutboundConnPropertyName. For example, the `propertyValue` of `Region` can be `us-west-2.`

## Declarative Metadata Sample Definition

The following sample definition has the suffix `.outboundNetworkConnection`.

```
<?xml version="1.0" encoding="UTF-8"?>
<OutboundNetworkConnection xmlns="http://soap.sforce.com/2006/04/metadata">
    <connectionType>AwsPrivateLink</connectionType>
    <description>Outbound Connection to make a callout to a Service deployed in AWS VPC</description>
    <isActive>true</isActive>
    <label>MyOutboundConnection</label>
    <outboundNetworkConnProperties>
        <propertyName>Region</propertyName>
        <propertyValue>us-west-2</propertyValue>
    </outboundNetworkConnProperties>
    <outboundNetworkConnProperties>
        <propertyName>AwsVpcEndpointServiceName</propertyName>
        <propertyValue>com.amazonaws.vpce.us-west-2.vpce-svc-00d7bd6285c123b4c</propertyValue>
    </outboundNetworkConnProperties>
    <status>Unprovisioned</status>
</OutboundNetworkConnection>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>sampleOutboundConnection</fullName>
    <types>
        <members>MyOutboundConnection</members>
        <name>OutboundNetworkConnection</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

