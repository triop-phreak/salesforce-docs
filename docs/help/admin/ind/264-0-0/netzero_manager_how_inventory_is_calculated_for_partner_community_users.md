---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 800fdcdb5d88c9fd9acddfe26da55b3e2a5b300ecae1a5b3026297709ba0d857
title: How Inventory Is Calculated for Emissions from Partner Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_inventory_is_calculated_for_partner_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_inventory_is_calculated_for_partner_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d21b094823d0e6d7b70339ee3e836563af2c6038c85170007d7ddab3c228e0a
description: Partner community users can use Experience Cloud and the Experience Cloud site that you create to upload their emissions data in Net Zero Cloud.
products:
  - Net Zero
release: "264"
---
# How Inventory Is Calculated for Emissions from Partner Community Users

Partner community users can use Experience Cloud and the Experience Cloud site that you create to upload their emissions data in Net Zero Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

As the parent company, you account for emissions for each entity in your organizational boundary separately and then roll them up to your company.

When consolidating the emissions across your hierarchy, you use your company’s account name (parent company) in the emissions source and annual emissions inventory. The carbon footprint records of the partner community users or affiliates look up to your company inventory.

Based on your company’s hierarchy or organizational boundaries, you use this process to consolidate the annual emissions inventory.

1. Create an account for your (parent) company.
2. Create accounts for the partner community users and set up your partner community users to access Net Zero Cloud objects using the Experience Cloud site that you create.
3. Create an internal organizational unit record for your company.
4. Define the account-account relationships and party-role relationships for the hierarchy to define relationships between your company and your partner community users.
5. Create an annual emissions inventory record for a specific year and your account.
    
    You can create only one annual emissions inventory record for an account for a specific year. However, you can create multiple inventories in the same org for the different partner community user accounts in the company hierarchy.
6. To represent what portion of emissions is allocated from partner company to parent company, create an emissions allocation record.
7. For partner community users to do their carbon accounting in an extended org:
    1. Associate the partner community user’s account with an emissions source.
    2. Associate the emissions source with the carbon footprint. The carbon footprint is associated with the account through the emissions source.
    3. Make sure that the reporting year on the carbon footprint is the year for which you (parent company) want to calculate the emissions inventory.
    4. Associate the carbon footprint with your (parent company) annual emissions inventory.
    5. To aggregate emissions from the partner community user’s carbon footprints, recalculate the partner community user's annual emissions inventory. Even though the partner community user’s carbon footprints don’t look up to the partner community user’s annual emissions inventory, they get aggregated in the partner community user’s inventory by using the account associated with the carbon footprint.
8. To do your own carbon accounting in an extended org:
    1. Associate your account with an emissions source.
    2. Associate the emissions source with the carbon footprint. The carbon footprint is associated with the account through the emissions source.
    3. Make sure that the reporting year on the carbon footprint is the year for which you want to calculate the emissions inventory.
    4. Associate the carbon footprint with your annual emissions inventory.
    5. Make sure that the partner community users have read-only access to your annual emissions inventory.
    6. To aggregate your company’s own emissions and consolidate emissions from all your partner community users, recalculate your annual emissions inventory. The carbon footprints that look up to your company inventory are rolled up into your inventory.

By default, when emissions are consolidated for the parent company across its extended organizational boundary, if an emissions allocation record isn’t defined, 100% emissions from all partners defined in the company hierarchy are aggregated in the related allocated emissions value in the parent inventory. For example, when there’s no allocation rule, 100% scope 1 emissions of the partner company are aggregated into the Allocated Scope 1 Emissions (tCO2e) field. Similarly, for scope 3 GHG categories, 100% emissions from partner company are allocated to the Allocated Scope 3 Emissions (tCO2e) field.

When an emissions allocation record is defined for the portion of emissions that are allocated from child company to parent, a percentage of emissions from all partners defined in the company hierarchy are aggregated in the related allocated emissions value in the parent inventory. For example, if company X has an external partner B, you can input percentage allocation that can be allocated from B to X for the specific scope and GHG category.