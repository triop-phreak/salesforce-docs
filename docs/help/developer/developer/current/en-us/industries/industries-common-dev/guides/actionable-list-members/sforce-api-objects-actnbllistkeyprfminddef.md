---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09b27ca375c07b7f00c3dd18741b377b4e4695b20f6f64b716c591ab829ef0ff
title: ActnblListKeyPrfmIndDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/sforce-api-objects-actnbllistkeyprfminddef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actnbllistkeyprfminddef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dda6a5fdf0f0280dfd91154470cd4acf6d2e4fe68edfa6403cea08f131afc368
products:
  - Industry Solutions
---

# ActnblListKeyPrfmIndDef

Represents the custom key performance indicators that are defined for a specific field in an object. This object is available in API version 60.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Access to this object requires the Industries Sales Excellence add-on license.

## Fields

### AggregateOperationName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The name of the aggregate operation associated with the custom key performance indicator.
- **Possible values**:

  - `Average`
  - `Count`
  - `Max`
  - `Min`
  - `Sum`

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the custom key performance indicator.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The developer name of the actionable list key performance indicator definition.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The field on which the operation associated with the custom key performance indicator is performed.

### FilterExpression

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The filters associated with the field on which the operation is performed.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Language of the actionable list key performance indicator definition.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. Controlling label for this actionable list key performance indicator definition.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values.

  - In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
  - In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ObjectName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The object associated with the custom key performance indicator.
- **Possible values**:

  - `Account`
  - `ActionableListMember`—Actionable List Member
  - `Asset`
  - `Case`
  - `Contact`
  - `HealthcareFacility`—Healthcare Facility
  - `Lead`
  - `Opportunity`
  - `MemberPlan`
  - `LearnerProfile`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the custom key performance indicator.
- **Possible values**:

  - `Active`
  - `Inactive`
