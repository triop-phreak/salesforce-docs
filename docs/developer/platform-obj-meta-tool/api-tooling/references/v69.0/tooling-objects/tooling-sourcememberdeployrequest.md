---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 270331d44b1327d57544107edc9b18b05753462db43fe710a21ab9d77b26a88d
title: SourceMemberDeployRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-sourcememberdeployrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sourcememberdeployrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 143d176291caf0e35748fd1cf4e3a11e23b3a7d30ce89dd59576e86793e9f774
products:
  - Salesforce Platform
---

# SourceMemberDeployRequest

Reserved for internal use.

## Version

Introduced in API version 55.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeployOperation

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **Add** — Add
  - **Delete** — Delete
  - **Update** — Update

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for the Source Member Deploy Request object.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the Source Member Deploy Request.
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
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the Source Member Deploy Request. In the UI, this field is MasterLabel.

### MemberName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update

### MemberType

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update

### RequestId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Request
- **Relationship type:** relationship
- **Refers to:** [DeployRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-deployrequest.html)

### RevisionCounter

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

