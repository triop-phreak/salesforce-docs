---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4a150f4c150f95c8a91ddb742aa8dea1e54457b4c143a0f8a83fe015f32b778
title: Households Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d122677a26b9a8721ea803c660796dc3a1f1c19ede81186cdb4d9d59084e7ed
description: Explore the key concepts of Households, including the configuration-driven setup, personas, prerequisites, and how the system dynamically renders household creation screens based on the household configuration.
products:
  - Financial Services
release: "264"
---
# Households Overview

Explore the key concepts of Households, including the configuration-driven setup, personas, prerequisites, and how the system dynamically renders household creation screens based on the household configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

The Households feature uses a configuration-driven setup that consolidates everything, from prerequisites to creation screen configuration, into a single Setup page. The setup experience and underlying objects vary depending on whether your org uses the Standard or Managed Package data model.

## User Personas in Households

The Households feature involves two key personas, each playing a distinct role in organizing client households, from creating the household configuration to creating, visualizing, and updating client households.

- Households Admin: Completes the prerequisites to set up a household and creates a household configuration. Creates a meeting playbook definition to make the Update Household action available to wealth advisors.
- Wealth Advisor: Creates and manages client households to deliver comprehensive financial planning. Conducts regular client meetings and actively identifies potential clients to grow their business. Creates a meeting playbook using the playbook definition configured by the org admin. Uses the playbook to launch the Update Household action after a client meeting to update the household records.

Before configuring household creation settings, prepare your org by completing a set of prerequisite tasks directly from the household configuration screen. Instead of navigating across multiple setup areas, you can easily enable required org preferences, set up record types, and assign permission sets in one place. The prerequisites vary slightly depending on whether your org uses the Standard or Managed Package data model. See [Prerequisites](https://help.salesforce.com/s/articleView?id=ind.fsc_households_prerequisites.htm&language=en_US) for details.

## Household Creation Settings

A household configuration defines the essential elements that you can customize to streamline the household creation screens. You can customize these elements:

- Primary Member: Configure the fields to show to your users when they create a primary member to add to a household.
- Relationship Definitions: Configure the fields to show to your users when they define the relationship between the household and the primary member.
- Household Account Mapping: Configure the fields your users see when providing the essential details of a household.
- Record Type: Configure the default record type that your users will use when creating a household.

The creation settings vary slightly depending on whether your org uses the Standard or Managed Package data model. See [Prerequisites](https://help.salesforce.com/s/articleView?id=ind.fsc_households_prerequisites.htm&language=en_US) for details.

## How Household Configuration Works for End Users

As a Households admin, after you save and sync a household configuration, the system automatically creates a corresponding context definition and syncs the data to it. This context definition serves as the data source for wealth advisors to create households. When you update the configuration later, save and sync your changes again to keep the context definition up to date. When a user creates a household, the system retrieves the context definition and automatically renders the creation screens. Users see only the fields that you configured, keeping the creation experience simplified.