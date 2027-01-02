---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd056365e9c5efff8cde94b1caa2930cd131ff098120795dbfbb869bc9ed72a9
title: CallDispositionCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calldispositioncategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calldispositioncategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57af52a957bdffa2fedd2e4761ca1e87763902948e29e3d7601a4380f9b7858b
products:
  - Salesforce Platform
---

# CallDispositionCategory

Represents the call outcome of a phone call that is used in reports and branching criteria for cadences.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### Category

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the call outcome.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language of the call category.
- **Possible values:**
  - **da** — Danish
  - **de** — German
  - **en_US** — English
  - **es** — Spanish
  - **es_MX** — Spanish (Mexico)
  - **fi** — Finnish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **ko** — Korean
  - **nl_NL** — Dutch
  - **no** — Norwegian
  - **pt_BR** — Portuguese (Brazil)
  - **ru** — Russian
  - **sv** — Swedish
  - **th** — Thai
  - **zh_CN** — Chinese (Simplified)
  - **zh_TW** — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The static name of the call outcome.

