---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fc949f6eb7c91a6099f5be1d2dfa6fe522ea078b36b4407b3270815a1ce07ca
title: Add Profiles and Permissions for B2B Store Community Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_assign_comm_membership.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_assign_comm_membership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1a5b4ae2cdf344a954074f00a17ba5ca741c8ac95b7f0521f87a6376d87f566
description: Specify which profiles and permission sets are members of the store community. Only users with profiles or permission sets that are part of a store’s community can access the store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Profiles and Permissions for B2B Store Community Members

Specify which profiles and permission sets are members of the store community. Only users with profiles or permission sets that are part of a store’s community can access the store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The person who created the store, or a person with the same profile as the person who created the store, must perform this task.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/gear.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter Feature Settings, select **Digital Experiences** and then select **All Sites**.
3. Next to your store name, select **Workspaces**.
4. On the My Workspaces page, click the **Administration** tile.
5. In the left pane, click **Members**.
6. From the Search dropdown, select **All**.
7. In the Available Profiles list, drag the profiles for your internal users, such as System Administrator and Commerce Business User, along with any other applicable profiles, such as your Shopper profile, to the **Selected Profiles** list.
    
    The user who created the store is already listed under Selected Profiles. For example, if you created the store as the Commerce Business User, the Commerce Business User profile is listed under Selected Profiles.
8. In the Permission Sets list, drag the permission sets that you want to have access to the store, such as buyers, buyer managers, or account switchers, to the **Selected Permission Sets** list.
9. Click **Save**.

#### See Also

- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)