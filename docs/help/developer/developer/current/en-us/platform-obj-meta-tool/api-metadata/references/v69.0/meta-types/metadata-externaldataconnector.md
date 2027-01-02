---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2cb50b5ba5f492cda293a66d2672f21248878e7f1f21598464ceb944bda76e7
title: ExternalDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externaldataconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externaldataconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45b0059bca60811863ecd7cc4b14cfc563819af44ec7405d96c38dc5ba7b7535
products:
  - Salesforce Platform
---

# ExternalDataConnector

Used to represent the object where the data was sourced.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExternalDataConnector components have the suffix externalDataConnector and are stored in the externalDataConnectors folder.

## Version

Introduced in API version 50.0.

## Special Access Rules

You need the Salesforce CustomizeApplication permission to access this object.

## Fields

### dataConnectionStatus

- **Type:** DataConnectionStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Indicates whether you’re connected to a data source.
- **Possible values:**
  - **Connected**
  - **Disconnected**
  - **Failed**

### dataConnectorConfiguration

- **Type:** string
- **Required:** Yes
- **Description:** Reference to the Data Connector Configuration that is used to retrieve or receive data such as DataConnectorS3.

### dataConnectorType

- **Type:** DataConnectorType (enumeration of type string)
- **Required:** Yes
- **Description:** Type of connection such as AmazonS3.
- **Possible values:**
  - **ACCOUNTENGAGEMENT**
  - **AmazonS3**
  - **CuratedEntity**
  - **DataCloud**
  - **ExternalPlatform**
  - **GoogleCloudStorage**
  - **IngestApi**
  - **SalesforceCommerceCloud**
  - **SalesforceDotCom**
  - **SalesforceInteractionStudio**
  - **SalesforceMarketingCloud**
  - **SFTP**
  - **StreamingApp**
  - **UPLOAD**

### dataPlatform

- **Type:** string
- **Required:** Yes
- **Description:** Reference to the Data Platform that provides or uses this data, such as Amazon_S3.

### externalDataTranObjects

- **Type:** [ExternalDataTranObject[]](./metadata-externaldatatranobject.md)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Stores the schema objects related to the data connector.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The UI name for the ExternalDataConnector.

## Declarative Metadata Sample Definition

The following is an example of a ExternalDataConnector component.

```
        <?xml version="1.0" encoding="UTF-8"?>
        <ExternalDataConnector xmlns="http://soap.sforce.com/2006/04/metadata">
        <dataConnectionStatus>Connected</dataConnectionStatus>
        <dataConnectorConfiguration>Person</dataConnectorConfiguration>
        <dataConnectorType>AmazonS3</dataConnectorType>
        <dataPlatform>Amazon_S3</dataPlatform>
        <masterLabel>AmazonS3</masterLabel>
        </ExternalDataConnector>
```

