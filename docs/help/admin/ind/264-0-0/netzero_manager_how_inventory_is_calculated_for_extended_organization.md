---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab022277b7d11cd813ad13cd600bce6514fc8d2d44e30846023a270efabc414c
title: How to Calculate Inventory for Emissions from Subsidiaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_inventory_is_calculated_for_extended_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_inventory_is_calculated_for_extended_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f01c60bcd64581d16673db11bce45b35fdce6a30aae1df50843b57c1d9f1fe37
description: Net Zero Cloud consolidates the annual emissions and procurement activities across a company’s subsidiaries or joint ventures to calculate the total annual emissions inventory for the parent company in a two-level extended organization. As the parent company, you account for emissions for each entity in your organizational boundary separately and then roll them up to your company.
products:
  - Net Zero
release: "264"
---
# How to Calculate Inventory for Emissions from Subsidiaries

Net Zero Cloud consolidates the annual emissions and procurement activities across a company’s subsidiaries or joint ventures to calculate the total annual emissions inventory for the parent company in a two-level extended organization. As the parent company, you account for emissions for each entity in your organizational boundary separately and then roll them up to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, turn on Organizational Boundaries: Two-Level Organizational Hierarchy. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&language=en_US).

When you consolidate the emissions across your hierarchy, use your company’s account name (parent company) in the emissions source and annual emissions inventory. The carbon footprint records of the subsidiaries also look up to your company inventory.

Based on your company’s hierarchy or organizational boundaries, use this checklist to consolidate the annual emissions inventory.

1. Create accounts for your company and the subsidiaries in your hierarchy.
2. Create an internal organizational unit record for your company.
3. Define the account-account relationships and party-role relationships for the hierarchy to define relationships between your company and your subsidiaries.
4. Create an annual emissions inventory record for a specific year and your account.
    
    You can create only one annual emissions inventory record for an account for a specific year. However, you can create multiple inventories in the same org for the different accounts in the company hierarchy.
5. To represent what portion of emissions is allocated from subsidiary companies to the parent company, create an emissions allocation record.
6. As the parent company, to do your own carbon accounting in an extended organization:
    
    1. Relate your account to an emissions source.
    2. Relate the emissions source to the carbon footprint. The carbon footprint relates to the account through the emissions source.
    3. Make sure that the reporting year on the carbon footprint is the year for which you want to calculate the emissions inventory.
    4. Relate the carbon footprint to your annual emissions inventory.
    5. Make sure that the subsidiary users have read-only access to your annual emissions inventory.
    6. To aggregate your company’s emissions and consolidate emissions from all your subsidiaries, recalculate your annual emissions inventory.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The Related tab of the parent annual emissions inventory shows the related carbon footprints.
7. For subsidiaries to do their carbon accounting in an extended organization:
    1. Relate the subsidiary account to an emissions source.
    2. Relate the emissions source to the carbon footprint. The carbon footprint relates to the account through the emissions source.
    3. Make sure that the reporting year on the carbon footprint is the year for which you (parent company) want to calculate the emissions inventory.
    4. Relate the carbon footprint to the parent company’s annual emissions inventory.
    5. To aggregate emissions from the subsidiary company carbon footprints, recalculate the subsidiary user’s annual emissions inventory. Even though the subsidiary company carbon footprints don’t look up to the subsidiary annual emissions inventory, Net Zero Cloud aggregates them in the subsidiary inventory by using the account related to the carbon footprint.
8. To calculate the allocated and final emissions in the parent company's annual emissions inventory:
    
    1. Recalculate parent annual emissions inventory to consolidate emissions for each scope across all subsidiaries within the company’s extended boundary into allocated emissions. Recalculating the parent company's annual emissions inventory won't automatically recalculate the subsidiary companies' annual emissions inventories. You must recalculate the subsidiary annual emissions inventories separately.
    2. When recalculating the parent company's annual emissions inventory, allocated emissions are calculated and their values populated.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note Subsidiary emissions are not directly aggregated from their respective annual emissions inventories. Instead, all carbon footprints associated with subsidiary company accounts are aggregated. This aggregation is performed for all subsidiaries to calculate allocated emissions. Therefore, any emissions overridden in a subsidiary's annual emissions inventory will not be rolled up into the parent company's annual emissions inventory.
    3. Final emissions for the parent company = Total emissions of the parent company + Allocated emissions (consolidated from its subsidiaries) of the parent company.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The Related tab of the subsidiary annual emissions inventory shows the associated carbon footprints.

By default, when you consolidate emissions for your company across your extended organizational boundary, if you don’t define an emissions allocation record, Net Zero Cloud aggregates 100% emissions from all subsidiaries defined in the company hierarchy in the related allocated emissions value in your inventory. For example, 100% of the scope 1 emissions of the subsidiaries are aggregated into the Allocated Scope 1 Emissions (tCO2e) field. Similarly, for scope 3 GHG categories, Net Zero Cloud allocates 100% emissions from subsidiaries to the Allocated Scope 3 Emissions (tCO2e) field.

When you define an emissions allocation record with percentage emissions allocation along with allocated-from and allocated-to accounts, Net Zero Cloud aggregates a percentage of emissions from the particular subsidiary in the hierarchy in the related allocated emissions fields in your inventory. For example, if company X has a subsidiary A and an external partner B, you can enter the percentage allocation to allocate from A to X and from B to X.