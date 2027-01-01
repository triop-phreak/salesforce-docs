---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b09cad41852f62e7c5d2a4eba2654ff6a7201ae6f936b41e3d40d08f22c382d
title: Actionable Relationship Center (ARC) Graphs for Household Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_arc_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_arc_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8a1892921d40726389e70cc9231e4080ce2d9cfb1ef8d85cb66281d1ccb3a97
description: View and manage household members, related contacts, and related accounts directly from household records by using Actionable Relationship Center (ARC) graphs. Explore the out-of-the-box ARC graphs that simplify relationship management and maintain data consistency.
products:
  - Financial Services
release: "264"
---
# Actionable Relationship Center (ARC) Graphs for Household Management

View and manage household members, related contacts, and related accounts directly from household records by using Actionable Relationship Center (ARC) graphs. Explore the out-of-the-box ARC graphs that simplify relationship management and maintain data consistency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

Actionable Relationship Center (ARC) graphs provide a visual, interactive way to view and manage household records. The household feature includes prebuilt ARC graphs to help you manage household relationships.

## Household Relationship Management Before Release 264.7

The Households feature earlier than the 264.7 release included these prebuilt ARC graphs to help you manage household relationships.

- Household Graph
- Household Graph for Managed Package

When you select New Member on the graph, it opens a standard account contact relationship record page. This page displays fields and sections based on the page layouts configured for that object in your organization. While these layouts display the necessary fields, they don’t guide you through the process or enforce step-by-step data validation.

## Household Relationship Management in 264.7 and Later

In 264.7 and later releases, the Households feature includes these enhanced prebuilt ARC graphs to help you manage household relationships.

- Household Management Graph
- Household Management Graph for Managed Package

When you click New Member on the graph, it launches a prebuilt flow instead of a standard page layout. The flow walks you through the task with purpose-built screens, guided logic, and validation rules. For example, selecting New Member on the graph launches the prebuilt Add Member to Household flow. Instead of navigating to a blank record page, the flow guides you to search for an existing account or create a new one, and then relates that person account to the household.

For a list of prebuilt flows available for your deployment model, see:

- [Prebuilt household management flows for Standard data model](https://help.salesforce.com/s/articleView?id=ind.fsc_households_standard_flows.htm&language=en_US)
- [Prebuilt household management flows for Managed Package data model](https://help.salesforce.com/s/articleView?id=ind.fsc_households_managed_package_flows.htm&language=en_US)

Here are a few advantages of the new ARC graphs.

- Guided, consistent experience: Every user follows a customized step-by-step process when adding members, linking related contacts, relating accounts, or editing relationship roles.
- Built-in validation: Guided screen logic and validation rules prevent incomplete or mismatched records from being saved to your database.
- Flexible customization: You can use the prebuilt flows as-is, or easily customize them to suit unique business requirements with minimal ARC graph configuration changes.