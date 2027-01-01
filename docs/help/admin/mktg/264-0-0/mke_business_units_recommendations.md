---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d492f5d4662a233b9ef7deb2121e721177fb7f1abe3ca744cf8847de3395d3b7
title: Recommendations for Existing Marketing Cloud Engagement Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_business_units_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_business_units_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bb8a863e16f5c4bfaf4492442eab8a51e3f8892427fcaa4b02aa22d3f6a1d81
description: For customers who use business units in Marketing Cloud Engagement, we recommend that you create a 1:1 business unit architecture. In other words, for each business unit that you use in Marketing Cloud Engagement, create and map a corresponding business unit in Marketing Cloud Next.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Recommendations for Existing Marketing Cloud Engagement Customers

For customers who use business units in Marketing Cloud Engagement, we recommend that you create a 1:1 business unit architecture. In other words, for each business unit that you use in Marketing Cloud Engagement, create and map a corresponding business unit in Marketing Cloud Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Corporate+</strong> and <strong>Enterprise+</strong> editions.</td></tr></tbody></table>

It’s a straightforward process to map a business unit in Marketing Cloud Next. You can also remove a business unit mapping. When you remove a business unit mapping, all the historical Marketing Cloud Engagement data is removed from the Marketing Cloud Next business unit, which can impact use cases that depend on that data.

A fast and flexible starting point is to map the top-level Marketing Cloud Engagement account—that is, the account that has an Enterprise ID (EID)—to the default data space in Data 360. After that, map each child business unit from Marketing Cloud Engagement to a separate data space, if applicable.

When your team is getting started with Marketing Cloud Next, we recommend that you create one or two pairings to begin with, as illustrated in this diagram.

![An Enterprise business unit from Marketing Cloud Engagement is connected to the default data space, and a child business unit is connected to a different data space.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_business_units/mke_business_units_recommendations_initial.png)

## Adding More Business Units

The flexible design of business units in Marketing Cloud Next makes it possible to add new business units at any time without disrupting your existing marketing data and content. As your business grows, add new business units and data spaces in Marketing Cloud Next, as illustrated in this diagram.

![An Enterprise business unit from Marketing Cloud Engagement is connected to the default data space, and several child business units are connected to their own separate data spaces.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_business_units/mke_business_units_recommendations_expand.png)

## Alternate Architecture: Hierarchy

Business units in Marketing Cloud Next don’t use a formal hierarchy in the same way that Marketing Cloud Engagement does. However, you can create an informal hierarchy by mapping a single Marketing Cloud Engagement business unit to multiple data spaces. By using this architecture, you can provide a single view into analytics across all of your business units.

Begin by mapping each Marketing Cloud Engagement business unit 1:1 to its own data space. Next, add mappings to a common data space to create a hierarchy. In this diagram, the red arrows indicate the initial connections from Marketing Cloud Engagement business units to the dedicated data spaces for each Marketing Cloud Next business unit. The blue arrows indicate subsequent connections between the child Marketing Cloud Engagement business units and the consolidated Marketing Cloud Next data space.

![An Enterprise business unit from Marketing Cloud Engagement is connected to the default data space, and two child business units are connected to their own data spaces. The two child business units are also connected to the default data space.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_business_units/mke_business_units_recommendations_hierarchy.png)

## Alternate Architecture: Business Unit Consolidation

Your account can create a limited number of business units based on the entitlements in your contract. If you have existing business units in Marketing Cloud Engagement that you don’t use, consider consolidating them in Marketing Cloud Next. Connect the top-level Enterprise account to the default data space, and then connect all the child business units from Marketing Cloud Engagement to a single, separate data space.

![An Enterprise business unit from Marketing Cloud Engagement is connected to the default data space. Two child business units are both connected to a single data space.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_business_units/mke_business_units_recommendations_consolidate.png)

## Alternate Architecture: Multitenant Consolidation

Business units in Marketing Cloud Next make it possible to bring several Marketing Cloud Engagement tenants together under a unified architecture. Unifying tenants gives you simplified permission management, easier data duplication, and global visibility into metrics across all business units. This diagram illustrates an architecture that combines multiple Marketing Cloud Engagement tenants into a single Marketing Cloud Next org with multiple business units.

![An Enterprise business unit from one Marketing Cloud Engagement tenant is connected to the default data space. An Enterprise business unit from a different Marketing Cloud Engagement tenant is connected to a different data space in the same org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_business_units/mke_business_units_recommendations_unify.png)

## Alternate Architecture: Multi-Org Expansion

Alternatively, you can move from a single Marketing Cloud Engagement tenant to multiple dedicated Salesforce orgs. This architecture is useful for situations where you want complete isolation of Salesforce orgs. For example, you can create a sandbox org that is isolated from your production org, as shown in this diagram.

![An Enterprise business unit from Marketing Cloud Engagement is connected to a data space in one Marketing Cloud Next org. Each child business unit connects to a data space in its own separate org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_business_units/mke_business_units_recommendations_multiorg.png)

#### See Also

- [Business Units in Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mke_business_units.htm&release=264.0.0&type=5 "Use business units in Marketing Cloud Engagement+ to scale and control your brand and your marketing activities. Business units make it possible for divisions within an organization to focus on their own marketing objectives, while also enabling reporting and access control across the entire enterprise.")
- [Get Started with Business Units](https://help.salesforce.com/s/articleView?id=mktg.mke_business_units_getting_started.htm&release=264.0.0&type=5 "Your Marketing Cloud Next account uses one business unit by default. To use business units in your account, complete these steps.")