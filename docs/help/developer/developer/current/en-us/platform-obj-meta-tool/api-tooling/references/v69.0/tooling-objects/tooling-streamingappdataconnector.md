---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa82a7239c4aa01b13261e2a3243f0b9c54cd5bdb02ec47cafec7a6dba18ae3
title: StreamingAppDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-streamingappdataconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-streamingappdataconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5afdb21d558ef97072d56dedee14192213216908082b8f47b7c58e5c05fe30
products:
  - Salesforce Platform
---

# StreamingAppDataConnector

## Version

Introduced in API version 62.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### Alias

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### AppIdentifier

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort

### DataConnectorType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **SalesforceMarketingCloud** — Salesforce Marketing Cloud
  - **SalesforceCommerceCloud** — B2C Commerce
  - **StreamingApp** — Websites & Mobile Apps
  - **SalesforceDotCom** — Salesforce CRM
  - **AmazonS3** — S3 (Legacy)
  - **AwsS3** — Amazon S3
  - **SFTP** — SFTP
  - **UPLOAD** — Upload
  - **IngestApi** — Ingestion API
  - **SalesforceInteractionStudio** — Marketing Cloud Personalization
  - **CuratedEntity** — Data Cloud (Loyalty)
  - **DataCloud** — Data Cloud
  - **GoogleCloudStorage** — Google Cloud Storage
  - **AzureBlob** — Azure Blob Storage
  - **ExternalPlatform** — External Platform
  - **StreamingFlow** — High Scale Flow Streaming

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the Streaming App Data Connector object.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 62.0
- **Description:** The internal name of the object. White spaces and special characters are escaped for validity. The name must:
- Contain characters, letters, or the underscore (_) character
- Must start with a letter
- Can't end with an underscore
- Can't contain two consecutive underscore characters.
Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the Streaming App Data Connector.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Label for the Streaming App Data Connector. In the UI, this field is MasterLabel.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 62.0
- **Description:** Streaming App Data Connector metadata. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### StreamingAppDataConnectorType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **MobileApp** — Mobile App
  - **WebApp** — Web App
  - **ServerApp** — Server App

