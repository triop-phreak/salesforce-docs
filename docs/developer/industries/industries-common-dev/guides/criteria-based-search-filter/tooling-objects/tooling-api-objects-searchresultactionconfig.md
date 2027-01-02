---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06502424e20c519b7f4323af81c33fbeb17dfd23ca0c87b58efbff819a7414e1
title: SearchResultActionConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/tooling-objects/tooling-api-objects-searchresultactionconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-searchresultactionconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aded4a964df932df2786d1bf40c37253fc31d33eaf1fa284bfd6cd41e2b219b
products:
  - Industry Solutions
---

# SearchResultActionConfig

Represents a collection of fields to set up the actions that a user can perform on results returned by criteria-based search. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object, Criteria-Based Search and Filter must be enabled in your org.

## Fields

### ActionReference

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The action that a user can launch for a search result. Specify the ID of an instance that corresponds to your action type.

### ActionScope

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the scope of the action that the user can launch.
- **Possible values**:

  - `Global`—Select to apply the action to all record types in the search result.
  - `Inline`—Select to restrict the action to a single record.

### ActionType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the type of action that a user can launch.
- **Possible values**:

  - `FlowDefinition`
  - `LightningWebComponent`
  - `OmniScript`—Available in API version 60.0 and later.

### AgentConfirmationMessage

- **Type**: textarea
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The confirmation message displayed to the agent. The character limit is 255.

### Description

- **Type**: textarea
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The description of the search result action configuration.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The developer name for the search result action configuration.

### IsAiAction

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the current action uses generative AI (`true`) or not (`false`).
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The language of the search result action configuration.

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Label for the search result action configuration. In the UI, this field is **Name**.

### Metadata

- **Type**: [SearchResultActionConfig](https://developer.salesforce.com/docs/industries/industries-common-dev/metadata-types/meta-searchresultactionconfig.md)
- **Properties**: Create, Nillable, Update
- **Description**: The search result action configuration’s metadata.
