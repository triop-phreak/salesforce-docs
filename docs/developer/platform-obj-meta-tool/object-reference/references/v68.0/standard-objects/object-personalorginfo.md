---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be0603ddc6b816643f15517f6efa75baee8c3a74516e0deb14aa82e6c986123f
title: PersonalOrgInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-personalorginfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalorginfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98c6245100cd59b188bf92bbfd926ce7775c7314fa37126b95ddbb5b96ba4d86
products:
  - Salesforce Platform
---
# PersonalOrgInfo

Represents the information for a Tableau Next personal org.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### DeletedBy

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user ID that deleted the personal org.

### DeletedDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date the personal org was deleted.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The description for the personal org.

### Details

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The details for the personal org.

### ErrorCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The error code for the personal org.

### Instance

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort

### IsPersonalOrgDeleted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 63.0
- **Description:** Indicates whether the personal org is deleted (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The API name of the personal org.

### OrgName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the personal org.

### PersonalOrg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the personal org.

### PrimaryOrgUser

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The email for the primary user of the personal org.

### PrimaryOrgUserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The user ID for the primary user of the personal org.

### SignupCountry

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The country of the personal org signup.

### SignupEmail

- **Type:** email
- **Properties:** Filter, Group, Sort
- **Description:** The user email used for personal org signup.

### SignupInstance

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Salesforce org instance used for personal org signup.

### SignupLanguage

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language used for personal org setup.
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

### SignupUsername

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The user name used for personal org signup.

### SourceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The source of the personal org.
- **Possible values:**
  - **TableauEinstein** — TableauEinstein — Tableau Next

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The status of the personal org.

The default value is `New`.
- **Possible values:**
  - **Active** — Active
  - **Creating** — Creating
  - **Deleted** — Deleted
  - **Error** — Error
  - **New** — New (default)
- **Default value:** New

### TemplateIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PersonalOrgInfoFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PersonalOrgInfoHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

