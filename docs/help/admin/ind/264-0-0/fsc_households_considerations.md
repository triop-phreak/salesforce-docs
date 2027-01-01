---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0d3248f32d528a9116146ed8466da46b992623983901d7348f59b8bfbe60fa9
title: Considerations for Setting Up Household Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e83fce2379108c5b22da33a41622c8d7f4f1cf3da9cfffdf3f15d16d60e909b5
description: Before you create a household configuration, review these key considerations and limitations.
products:
  - Financial Services
release: "264"
---
# Considerations for Setting Up Household Configuration

Before you create a household configuration, review these key considerations and limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

Review these key considerations.

- Specifying the primary member when creating the household is mandatory.
- When linking a member to a household from an Actionable Relationship Center (ARC) graph, select the Included in Group checkbox. This requirement applies only to the standard data model.
- Users who create households must have access to the person account record type and the household record type that an admin selects when creating a household configuration.
- Image settings in an ARC graph are available only for the Contact object.
- To help wealth advisors designate the primary member of a household, grant them field-level security access to the Primary Member and Primary Group fields. Depending on your data model, grant access to these fields:
    - Fields on the AccountContactRelation managed package object: Primary\_\_c and PrimaryGroup\_\_c
    - Fields on the AccountContactRelation standard object: IsPrimaryMember and IsPrimaryGroup
- Standard Data Model: In release 264.7 and later, new orgs show the Household Management Graph component on the Client 360 page by default. Orgs configured before the release 264.7, retain the legacy Household Graph component. To use flow-driven workflows and built-in data validation, edit your Client Detail page in Lightning App Builder and replace the legacy graph, Household Graph with the enhanced graph, Household Management Graph.
- Managed Package Data Model: When you deploy the managed package repo, the Client Detail page automatically updates to show the Household Management Graph for Managed Package component. If you prefer to continue by using the legacy graph, edit your Client Detail page in Lightning App Builder and replace the new component with the Household Graph for Managed Package component.
- Make sure that flow users have read and edit permissions for all objects and fields referenced, queried, or updated by the flow.