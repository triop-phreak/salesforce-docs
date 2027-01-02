---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03c26007d695c945ce5081bfffc48ea1156facb4298edd7f772c823eb67d8747
title: MarketingProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-marketingprogram.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d03264f7ba4d4576da68702106b9bc6b48ff94853a6b378f97be91fb53763d4
products:
  - Salesforce Platform
---
# MarketingProgram

Represents a marketing program in a marketing hierarchy group that's tied to a specific node in the hierarchy.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### AudienceProfile

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The persona of the marketing program's target audience, describing the mindset, motivations, and defining traits that characterize them, such as a visionary steward focused on ethical legacy or a technical skeptic who demands proof over promises.

### BrandGuardrail

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The rules that keep the marketing program's communications consistent with the brand's identity and positioning, such as presenting the brand as a trusted governance leader, avoiding startup aesthetics, or requiring an evidence-led brand voice. Establishes the boundaries for how the brand is represented across visual identity, tone, and messaging.

### BusinessUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the business unit associated with the marketing program.

This field is a relationship field.
- **Relationship name:** BusinessUnit
- **Relationship type:** relationship
- **Refers to:** BusinessUnit

### ChannelList

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The list of channels available to the marketing program for reaching its audience, such as a corporate website, executive PR, or industry events. Defines the complete range of channels at the program level, from which campaigns created under the program select a more specific subset.

### CommunicationExclusions

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The elements that the marketing program's communications must avoid, such as competitor mentions, restricted words, or unsubstantiated claims.

### CommunicationInclusions

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The elements that the marketing program's communications must always include, such as SOC 2 Type II compliance, HIPAA compliance, or cryptographic proof.

### CommunicationStyle

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The formatting and style conventions that the marketing program's communications follow, such as long-form academic documents, data-heavy slide decks, or bulleted technical whitepapers.

### CommunicationTone

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The tone that the marketing program's communications convey, such as authoritative, consultative, or peer-to-peer.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the marketing program.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the end date of the marketing program.

### ExternalSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique identifier of the marketing program in an external system.

### KeyBenefits

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The key benefits that the marketing program promotes to its audience, such as regulatory safety, patient trust, or seamless API integration

### KeyMessage

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The primary message that the marketing program conveys to its audience, capturing the central theme or business value the audience should resonate with.

### KeyOffering

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The key offering that the marketing program intends to promote to its audience, such as access to an industry charter, a strategy consultation, or a technical proof of concept.

### MarketingHierGroupDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the marketing hierarchy group definition associated with the marketing program.

This field is a relationship field.
- **Relationship name:** MarketingHierGroupDef
- **Relationship type:** relationship
- **Refers to:** MarketingHierarchyGroupDef

### MarketingHierGrpNdDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the marketing hierarchy group node definition associated with the marketing program.

This field is a relationship field.
- **Relationship name:** MarketingHierGrpNdDef
- **Relationship type:** relationship
- **Refers to:** MarketingHierarchyGroupNodeDef

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the marketing program.

### OverallComplianceStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the compliance status of the marketing program based on the reviews of all applicable compliance controls.

The default value is `NotStarted`.
- **Possible values:**
  - **Compliant** — Compliant
  - **NotCompliant** — NotCompliant — Not Compliant
  - **NotStarted** — NotStarted (default) — Not Started
- **Default value:** NotStarted

### ParentMarketingProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the marketing program that the current program rolls up to.

This field is a relationship field.
- **Relationship name:** ParentMarketingProgram
- **Relationship type:** relationship
- **Refers to:** [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### RootMarketingProgramId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the top-level marketing program that the current program rolls up to.

This field is a relationship field.
- **Relationship name:** RootMarketingProgram
- **Relationship type:** relationship
- **Refers to:** [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### Stage

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the current stage of the marketing program.

The default value is `Discovery`.
- **Possible values:**
  - **Approval** — Approval
  - **Archive** — Archive
  - **Completed** — Completed
  - **Development** — Development
  - **Discovery** — Discovery (default)
  - **Execution** — Execution
  - **Planning** — Planning
- **Default value:** Discovery

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the start date of the marketing program.

### TargetAudience

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The audience segment that the marketing program is intended to reach, such as Global Fortune 500 enterprises, hospital systems, or IT architects and chief security officers.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MarketingProgramFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MarketingProgramHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MarketingProgramShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

