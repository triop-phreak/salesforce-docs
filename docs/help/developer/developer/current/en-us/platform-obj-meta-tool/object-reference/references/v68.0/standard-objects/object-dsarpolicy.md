---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3b213a7307d20cfc6d75c16df80290b454e63d46972f3bde5208ed0825c5131
title: DsarPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-dsarpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dsarpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0b48ea07b6e2dec91609b10a573006551a4c1edd702f89c2a34b0917d851d1a
products:
  - Salesforce Platform
---
# DsarPolicy

Represents a Data Subject Access Request (DSAR) policy created in the Privacy Center managed package. DSAR policies anonymize or transfer personal data from your org at your customer’s request.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is for Privacy Center customers with the ReadAllData or PrivacyDataAccess permissions.

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the policy. The description is limited to 255 characters.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Developer name of the policy.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this policy can be used (`true`) or not (`false`) for data subject (customer) requests. The default value is `false`.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the MasterLabel.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Label of the policy.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as the object.

- **[DsarPolicyLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dsarpolicylog.md)**: Sharing is available for the object.

