---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac7a72fb9ae97ebbb04aae90ac555c8145698d43b38797fad255f296ba9779f2
title: AnimationRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-animationrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-animationrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 174057a7859f8b8b33a803c489c5947165566482cd3b807b7e4ca9a19a63e25c
products:
  - Salesforce Platform
---
# AnimationRule

Represents criteria for determining when an animation is displayed to Path users.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 46.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AnimationFrequency

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Required. The frequency with which an animation is displayed when a user selects the designated picklist values in a path. A value of `always` triggers an animation every time. The values `often`, `sometimes`, and `rarely` trigger an animation progressively less frequently.
- **Possible values:**
  - **always** — always
  - **often** — often
  - **sometimes** — sometimes
  - **rarely** — rarely

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The developer name for the animation rule.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 46.0
- **Description:** The full name of the associated metadata object in Metadata API.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsActive

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the animation rule is active (`true`) or not (`false`).
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language in the user’s personal settings.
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
- **Description:** The label for the animation rule.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 46.0
- **Description:** AnimationRule metadata from the mns namespace.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### RecordTypeContext

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** An enum to track whether this AnimationRule applies to all record types for the associated sObject, or only to a single or main record type. Valid values are `All`, `Custom`, and `Master`.
- **Possible values:**
  - **All** — All
  - **Custom** — Custom
  - **Master** — Master

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** The object on which the animation rule is run.

### TargetField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Name of the field used to determine when to display an animation.

### TargetFieldChangeToValues

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** Values used to determine when to display an animation. When a user selects a value in `TargetField` that matches a value stored in `TargetFieldChangeToValues`, the animation is displayed.

