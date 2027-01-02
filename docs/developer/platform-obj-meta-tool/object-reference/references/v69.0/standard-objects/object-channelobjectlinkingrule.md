---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79d9231a65c25d9bf8e342bd90458bf06941dceb36a3922ff3aeabf88d244cd0
title: ChannelObjectLinkingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-channelobjectlinkingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelobjectlinkingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01f5d6889cba45e159d00b17f57520efe95fcfa08f0eb63d6ffebe2b97146a41
products:
  - Salesforce Platform
---

# ChannelObjectLinkingRule

Represents a rule for linking a channel interaction with an object (such as Lead or Contact).

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ActionForNoRecordFound

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Action to take when no matching records are found.
- **Possible values:**
  - **CreateNewRecordAndLink** — CreateNewRecordAndLink — Create Record and Link (Recommended)
  - **PromptAgent** — PromptAgent — Prompt Agent

### ActionForSingleRecordFound

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Action to take when one matching record is found.
- **Possible values:**
  - **AutoLink** — AutoLink — Auto-Link Record (Recommended)
  - **PromptAgent** — PromptAgent — Prompt Agent

### ChannelType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of channel used for this rule.
- **Possible values:**
  - **FacebookMessenger** — FacebookMessenger
  - **Phone** — Phone
  - **Text** — Text
  - **WeChat** — WeChat
  - **WhatsApp** — WhatsApp

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description for this linking rule.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsLinkedRecordOpenedAsSubTab

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether to open the linked record as a subtab when the link is established.

### IsRuleActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the rule is active.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language for this linking rule.
- **Possible values:**
  - **ar** — ar — Arabic
  - **bg** — bg — Bulgarian
  - **cs** — cs — Czech
  - **da** — da — Danish
  - **de** — de — German
  - **el** — el — Greek
  - **en_GB** — en_GB — English (UK)
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **hr** — hr — Croatian
  - **hu** — hu — Hungarian
  - **in** — in — Indonesian
  - **it** — it — Italian
  - **iw** — iw — Hebrew
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pl** — pl — Polish
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **pt_PT** — pt_PT — Portuguese (European)
  - **ro** — ro — Romanian
  - **ru** — ru — Russian
  - **sk** — sk — Slovak
  - **sl** — sl — Slovene
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **tr** — tr — Turkish
  - **uk** — uk — Ukrainian
  - **vi** — vi — Vietnamese
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique label name for this rule.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ObjectToLink

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of object to link to the channel interaction.
- **Possible values:**
  - **Contact** — Contact

### RuleName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name of the rule as it appears in the UI. Maximum length is 80 characters.

