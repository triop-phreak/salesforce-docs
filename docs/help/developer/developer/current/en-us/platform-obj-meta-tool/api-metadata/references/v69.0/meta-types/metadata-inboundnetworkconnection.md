---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 588e108e98aa23be0fdd614de718dd8e9bb9104ac62b0fd5b864ab3c191b9d15
title: InboundNetworkConnection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-inboundnetworkconnection.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-inboundnetworkconnection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63afb62a4095c754c9f0dc9082690ef4cdae0ee1a09885aec218b9d46d460175
products:
  - Salesforce Platform
---

# InboundNetworkConnection

Represents a private connection between a third-party data service and a Salesforce org. The connection is inbound because the callouts are coming *into* Salesforce.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

InboundNetworkConnection components have the suffix `.inboundNetworkConnection` and are stored in the `inboundNetworkConnections` folder.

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
- **Required:** Yes
- **Description:** Required. A description of the connection. Maximum of 255 characters.

### inboundNetworkConnProperties

- **Type:** [InboundNetworkConnProperty[]](#inboundnetworkconnproperty-type)
- **Required:** No
- **Description:** Name-value pairs that describe the properties of the inbound network connection. Specify a name-value pair for each of the properties.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Specifies whether the connection is active (`true`) or not(`false`). The default value is `false`.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly label for the connection.

### status

- **Type:** ExternalConnectionStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Connection status. The connection is initially Unprovisioned and moves through the other states automatically after an admin performs a Provision, Sync, or Teardown action.
- **Possible values:**
  - **Unprovisioned**
  - **Allocating**
  - **PendingAcceptance**
  - **PendingActivation**
  - **RejectedRemotely**
  - **DeletedRemotely**
  - **TeardownInProgress**
  - **Ready**

## InboundNetworkConnProperty Type

Represents a name-value pair that describes the properties of the inbound network connection.

### Fields

#### propertyName

- **Type:** InboundConnPropertyName (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The name of a property used to establish an InboundNetworkConnection.
- **Possible values:**
  - **AwsVpcEndpointId** — The unique endpoint ID for connections to an AWS Virtual Private Cloud (VPC). The value is read-only when the `status` is `Ready`.
  - **Region** — The region in which the VPC is hosted.
  - **SourceIpRanges** — The ranges of source IP address allocated to this inbound connection by the Salesforce-managed VPC in your cloud provider.

#### propertyValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value of InboundConnPropertyName. An example of the `propertyValue` of `Region` is `us-west-2.`

The `propertyValue` of `SourceIpRanges` is a JSON string that lists the start and end IP address for each range. This example shows two IP address ranges.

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

## Declarative Metadata Sample Definition

The following sample definition has the suffix `.inboundNetworkConnection`.

```
<?xml version="1.0" encoding="UTF-8"?>
<InboundNetworkConnection xmlns="http://soap.sforce.com/2006/04/metadata">
    <connectionType>AwsPrivateLink</connectionType>
    <description>This is an Inbound Connection to make API calls into Salesforce</description>
    <inboundNetworkConnProperties>
        <propertyName>Region</propertyName>
        <propertyValue>us-west-2</propertyValue>
    </inboundNetworkConnProperties>
    <inboundNetworkConnProperties>
        <propertyName>AwsVpcEndpointId</propertyName>
        <propertyValue>vpce-02ccb5fac2bacaceb</propertyValue>
    </inboundNetworkConnProperties>
    <inboundNetworkConnProperties>
        <propertyName>SourceIpRanges</propertyName>
        <propertyValue>[ { "startIp":"10.10.10.0", "endIp":"10.10.10.3" }, { "startIp":"100.100.100.0", "endIp":"100.100.100.15" } ]</propertyValue>
    </inboundNetworkConnProperties>
    <isActive>true</isActive>
    <label>MyInboundConnection</label>
    <status>Unprovisioned</status>
</InboundNetworkConnection>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>sampleInboundConnection</fullName>
    <types>
        <members>MyInboundConnection</members>
        <name>InboundNetworkConnection</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

