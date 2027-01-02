---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9d5d1da5a4df277f60c91c711a82cf0f285398d72c715fbaa15af1e9e0fec49
title: CampaignInfluence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-campaigninfluence.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninfluence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83fe7bd99e1096e347eab26dc7bb7122f0c759d8392b232c29bcf5d0e8bbe6f1
products:
  - Salesforce Platform
---
# CampaignInfluence

Represents the association between a campaign and an opportunity in Customizable Campaign Influence.

To ingest this object in Data Cloud, set up the Data Cloud Salesforce Connector permission set. See [Enable Object and Field Permissions for CRM Connections.](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&type=5)

**note:** This information applies only to Customizable Campaign Influence and not to [Campaign Influence 1.0](https://help.salesforce.com/s/articleView?id=sf.campaigns_influence_original.htm) .

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Customizable Campaign Influence must be enabled. Customer Portal users can’t access this object.

## Fields

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the campaign that’s related to the opportunity.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### CampaignMemberId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the campaign member related to the opportunity. Not available in the UI.
- **Relationship name:** CampaignMember
- **Relationship type:** relationship
- **Refers to:** [CampaignMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmember.html)

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the contact on the associated opportunity.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Influence

- **Type:** percent
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** The percentage of the Amount field for the related opportunity that’s attributed to the campaign.

### LeadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Relationship name:** Lead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the campaign influence model that’s related to the record.
- **Relationship name:** Model
- **Relationship type:** relationship
- **Refers to:** [CampaignInfluenceModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninfluencemodel.html)

### OpportunityContactRoleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The opportunity contact role ID of the related opportunity. Not available in the UI.
- **Relationship name:** OpportunityContactRole
- **Relationship type:** relationship
- **Refers to:** [OpportunityContactRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrole.html)

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related opportunity.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### RevenueShare

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of revenue from the related opportunity attributed to the campaign.

## Usage

Use this object to create campaign influence records for your custom campaign influence models. Don’t create campaign influence records for the Primary Campaign Source model. Records added to the Primary Campaign Source model via the API are deleted when the model is recalculated.

