---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb1515b9b78e91cced7b059ae86860b1accb11037a82c0471cdbbe10384ff729
title: Access Grants with Territory Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_territory_hierarchy_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_territory_hierarchy_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55cd534e5913d432f5692905c40a31b613f2cbe661c1a4b7c3ef80d4c6185044
description: If your users work in sales territories, a territory hierarchy policy gives them access to records they own and records assigned to their territory or any territory that belongs to it.
products:
  - Data 360
release: "264"
---
# Access Grants with Territory Hierarchy

If your users work in sales territories, a territory hierarchy policy gives them access to records they own and records assigned to their territory or any territory that belongs to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

A territory hierarchy policy grants a user read access to a record in either of these cases.

- The user owns the record. The policy compares the value in the **Variable** field, such as the `OwnerId` value, with the logged-in user’s ID. If the values match, the policy skips the hierarchy checks and grants access. This doesn’t apply to fields without a user ID, such as `AccountId` or `TerritoryId`.
- The user and the record are connected through the territory hierarchy. A user-territory association (UTA) assigns the user to a territory, while an object-territory association (OTA) assigns the record to that territory or one of its child territories. Both associations are required to establish the connection.

## Object-Territory Associations

An OTA assigns a record, such as an account, lead, or opportunity, to a sales territory. In Data 360, each OTA is stored as a row in the `ObjectTerritory2Association` data lake object (DLO). When you assign a record to a territory, hierarchy ingestion adds the corresponding OTA row. Users gain access to the record after the next data sync, which takes up to 15 minutes. This access extends to users assigned to the territory through a UTA and users who have access to the parent territories in the territory hierarchy.

The OTA identifies the record by its primary key, so it works with both DLOs and data model objects (DMOs).

## Territory Access Rules

A territory hierarchy policy follows these rules.

- Access flows down the hierarchy. A user in a territory sees records assigned to that territory or any of its child territories.
- A user in a child territory doesn’t see records assigned only to a parent territory.
- A user doesn’t see records assigned only to a sibling territory.
- A user who shares a territory with the record owner doesn’t get access to the record. Access depends on the territory that the record’s OTA assigns it to and on the user’s UTA membership in that territory or in a parent territory.

For example, your territory hierarchy has an `Americas` territory with two child territories, West and East. An OTA assigns an account to West. The policy gives these results.

- A user in the `Americas` territory sees the account. The `Americas` territory is the parent of the West territory, so access flows down.
- A user in the West territory sees the account. The account is assigned to the user’s own territory.
- A user in the East territory doesn’t see the account. The East territory is a sibling of the West territory.
- The account owner sees the account in any territory. The user owns the record.

To bring territory data into Data 360, see [Ingest Hierarchical Data](https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_hierarchy_data.htm&release=264.0.0&type=5 "Bring Salesforce CRM organizational hierarchies into Data 360. Data 360 supports only Role, Manager, and Territory hierarchies. After ingestion, reference these hierarchies in hierarchy-based record-level security (RLS) policies."). To create the policy, see [Configure Territory Hierarchy Policies](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_territory_hierarchy_policy.htm&release=264.0.0&type=5 "Create and activate a policy that grants your users access to Data 360 records they own or that are assigned to their territory or a child territory.").