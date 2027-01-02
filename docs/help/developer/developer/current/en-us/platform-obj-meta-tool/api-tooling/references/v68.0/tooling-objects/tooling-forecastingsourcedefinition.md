---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 778c6e7895f826f07ff7c5bd721a5ae266090ed23810dca6e8a3ddec1a09ca92
title: ForecastingSourceDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-forecastingsourcedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-forecastingsourcedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60d924c5905bd00fb76735f861aba339dd3e9c971dd69b741aa88d7dc17e0043
products:
  - Salesforce Platform
---
# ForecastingSourceDefinition

Represents the object, measure, date type, and hierarchy that a forecast uses to project sales.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 52.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `POST`, `Query`

## Fields

### CategoryField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Name of the forecast category that is associated with the forecast type.

### DateField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Field that is used for the forecast type’s date type. For example, the `CloseDate` field on Opportunity is used for opportunity close date–based forecast types.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Required. The name of the forecasting source definition.

### FamilyField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Use this field to group forecasts by product family.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 52.0
- **Description:** The full name of the forecasting source definition.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The language of the forecasting source definition.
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

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Required. Controlling label for this forecasting source definition.

### MeasureField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Field that is used for the forecast type’s measure. For example, the `Amount` field on Opportunity is associated with revenue-based forecast types.

Possible values are*: *Where `Custom` represents the name of the custom field that a forecast type’s measure is based on. Example: Use the `Megawatts__c` custom field to forecast energy consumption.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 52.0
- **Description:** The metadata of the forecasting source definition.

### SourceObject

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Required. Object associated with this forecasting source definition.

### Territory2Field

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** For a territory-based forecast type, indicates the field that is used for territory information.

For user role–based forecast types, this value is `null`.

### UserField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies who owns the forecast.

