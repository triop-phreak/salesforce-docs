---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48037bfe6247ebc3947dc041b3ab97a4afd16c5a0741db2ffaef7e3692acfdd4
title: CaseSubjectParticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casesubjectparticle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casesubjectparticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d55f751a06ec3d6f1a1a9eef37039d1ea7128163f00f663a520d5d50e814256a
products:
  - Salesforce Platform
---

# CaseSubjectParticle

Represents the Social Business Rules custom format for the **Case Subject** field on cases created from inbound social posts.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for the CaseSubjectParticle object.

This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Index

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The order in which the custom **Case Subject** is generated, meaning if the social network is 0 and the social message is 1, then the subject generates as `Twitter | Tweet`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the case subject field.
- **Possible values:**
  - **ar** — ar — Arabic
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **iw** — iw — Hebrew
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
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the case subject field.

### TextField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies inbound social content added to **Case Subject** in case records.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Specifies the custom **Case Subject** format from which inbound social content appears in case records.
- **Possible values:**
  - **ColonSeparator** — ColonSeparator
  - **Content** — Content — Message
  - **HyphenSeparator** — HyphenSeparator
  - **MessageType** — MessageType
  - **PipeSeparator** — PipeSeparator
  - **ProvidedString** — ProvidedString
  - **RealName** — RealName
  - **Sentiment** — Sentiment
  - **SocialHandle** — SocialHandle
  - **SocialNetwork** — SocialNetwork
  - **Source** — Source

## Usage

In the Salesforce UI, case subjects are brief descriptions of cases. They are what agents see on cases first. Social Business Rules specify the brief descriptions of cases created from social posts. Using CaseSubjectParticle objects you can build your own case subject format, where each object represents a social post's component. For example, combining CaseSubjectParticle objects with components for types `MessageType`, `RealName`, and `SocialNetwork` results in "Tweet Customer123 Twitter".

