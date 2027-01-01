---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 751faffcd936a8e36cf344a9a5fc031c78c9b7df8b70fc4f5e2c032b04a5cfed
title: Configure Asset Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/assets_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.assets_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129d5c9ff946016590b765a7a659e754cf309b750f21d4bcd13371083f6a065e
description: Customize your page layouts and object permissions to control how your users work with assets.
products:
  - Field Service
release: "264"
---
# Configure Asset Settings

Customize your page layouts and object permissions to control how your users work with assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124472e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124472e71 ">To edit page layouts and set field history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124472e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124472e71 ">To create and edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124472e71 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. Make the Assets tab visible to your users.
    
    Users create and manage assets from this tab. You can add the tab to a custom app or instruct users to add the tab in Salesforce.
2. Customize user permissions. By default, standard users have Read, Create, Edit, and Delete permissions on assets.
    
     
    | Users Who Will... | Need These Permissions |
    | --- | --- |
    | View assets and the Assets tab | Read on assets |
    | Create assets | Create on assets |
    | Update assets | Edit on assets |
    | Delete assets | Delete on assets |
3. Optionally, enable sharing for assets. If asset sharing isn’t enabled, asset access is determined by the parent object’s sharing rules.
    1. In Classic Setup, enter Asset Settings in the Quick Find box, then click **Asset Settings**.
    2. Enable asset sharing, and select a default asset owner.
    3. Save your changes.
4. Customize page layouts.
    1. If you want to be able to make one asset a child of another asset, add the Parent Asset field and Child Assets related list to asset page layouts. To give users more context, add the read-only Root Asset field, which lists the top-level asset in an asset hierarchy.
    2. Control which related lists appear on asset detail pages. The following lists are available:
        
        - Cases: Cases tracking issues with the asset.
        - Child Assets: The asset’s child assets. 
            
            ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_tip.png)
            
            Tip If an asset is part of a hierarchy of 500 or fewer assets, click **View Asset Hierarchy** on the asset’s detail page to view an expandable tree grid of the hierarchy.
        - Contract Line Items: Contract line items associated with the asset. Available only if entitlement management is enabled.
        - Entitlements: Entitlements associated with the asset, which indicate the level of customer service its owner is entitled to. Available only if entitlement management is enabled.
        - Locations: Locations associated with the asset, such as warehouses. Available only if Field Service is enabled.
        - Maintenance Plans: Maintenance plans tracking periodic maintenance performed on the asset. Available only if Field Service is enabled.
        - Primary Assets: Assets that replaced the current asset (for example, if the current asset required maintenance or was an older model).
        - Related Assets: Assets that were replaced by the current asset.
        - Work Orders: Work orders tracking work performed on the asset.
        - Work Order Line Items: Work order line items tracking work performed on the asset.
    3. Update your asset page layouts to let Lightning Experience users view a tree grid of an asset hierarchy. In the page layout editor, select **Mobile & Lightning Actions**, then drag the **View Asset Hierarchy** action onto the layout.
    4. Add the Assets related list to record page layouts. It’s available on page layouts for the following objects:
        
        - Accounts
        - Contacts
        - Products
        - Locations (available only if Field Service is enabled)