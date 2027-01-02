---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9eb12285474468736254b402c4f981e8885b23c7d86cd0babc2b2720d563f5e
title: TaxEngineProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-taxengineprovider.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-taxengineprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d1a911dba26ae6ee8c92ace311e4988d60847045093c09ba29d8768f03e0c71
products:
  - Revenue Cloud
---

# TaxEngineProvider

Represents general information about a service that manages a tax engine. Tax engine providers have a one-to-many relationship with tax engines, where the tax engine record represents a specific configuration of a tax engine that can be assigned to multiple order items. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

You need the Tax Admin permission set to access this object.

## Fields

### ApexAdapterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the Apex adapter used by the tax provider. This field is unique within your organization.

This field is a relationship field.

-   **Relationship Name**: ApexAdapter
-   **Refers To**: ApexClass

### CustomMetadataTypeApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the custom metadata type that defines field mappings for tax callout requests and responses. The custom metadata type name is referenced by the tax engine provider to identify the metadata configuration to use. Available in API version 65.0 and later.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional details about the tax engine provider.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The API name for the tax engine provider record.

### InvoiceLineThreshold

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The minimum number of invoice lines that's required to trigger the large-scale tax calculation. Available in API version 69.0 and later.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language used by the tax engine provider. Values appear based on their language codes in Salesforce, such as `da` for Danish or `th` for Thai.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The label used for the tax engine’s API in Salesforce.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The Apex namespace prefix of the API used for the tax engine.

### ShouldUseLrgScaleTaxProcessing

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether large-scale tax processing is used (`true`) or not (`false`). Available in API version 69.0 and later.

The default value is `false`.

### TaxCallStatusCheckAttempts

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of status checks for a large-scale tax calculation result before the request times out. Available in API version 69.0 and later.

### TaxCallStatusCheckInterval

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The interval, in seconds, between status checks for a large-scale tax calculation result. Available in API version 69.0 and later.
