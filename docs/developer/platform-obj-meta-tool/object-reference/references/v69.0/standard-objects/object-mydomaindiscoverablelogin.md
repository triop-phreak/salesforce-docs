---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa4b71e7484434384c8d7b4bdce7c07fdb320b5b7d4edfdf210c8a292d30804e
title: MyDomainDiscoverableLogin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mydomaindiscoverablelogin.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mydomaindiscoverablelogin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a2ac9c890db4ae5fefacb452098e0fb1636fe6ef089cd040af4f8e71da7924
products:
  - Salesforce Platform
---
# MyDomainDiscoverableLogin

Represents configuration settings when the My Domain login page type is Discovery. Login Discovery provides an identity-first login experience, where the login page contains the identifier field only. Based on the identifier entered, a handler determines how to authenticate the user.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ApexHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the Apex handler that contains the Discovery authentication logic.

This is a relationship field.
- **Relationship name:** ApexHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### ExecuteApexHandlerAsId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who is executing the handler. Requires Manage User permission.

This is a relationship field.
- **Relationship name:** ExecuteApexHandlerAs
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the `MasterLabel`.
- **Possible values:**
  - **da** — da
  - **de** — de
  - **en_US** — en_US
  - **es** — es
  - **es_MX** — es_MX — Mexican)
  - **fi** — fi
  - **fr** — fr
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **nl_NL** — nl_NL
  - **no** — no
  - **pt_BR** — pt_BR — Brazilian)
  - **ru** — ru
  - **sv** — sv
  - **th** — th
  - **zh_CN** — zh_CN — Simplified)
  - **zh_TW** — zh_TW — Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the action link group template.

### UsernameLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Login prompt on login page when the My Domain login page type is Discovery. It supports localization with custom labels.

## Usage

Use this object to access the My Domain Login Discovery Page, which is a login page type that prompts users to identity themselves with an email address, phone number, or custom identifier. My Domain Login Discovery performs an interview-based login process, where users are first prompted to provide identity and then authenticated. For example, users receive a verification code that they enter to complete the login process.

