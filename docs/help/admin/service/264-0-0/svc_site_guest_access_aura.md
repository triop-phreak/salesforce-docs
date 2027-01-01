---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8f7d0e941f6653b9a5d50a059f551f7b1d381d2a83d7ee833078b41fef0ea3f
title: Configure Aura Guest User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_guest_access_aura.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_guest_access_aura.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc8ec0739c90f5c0c6b99d501b60d63cbd0048b2295d666dde1d0a87a238800f
description: Create a Visualforce page for your Aura Service Catalog Site so guest users have access to view and request catalog items.
products:
  - Service Cloud
release: "264"
---
# Configure Aura Guest User Access

Create a Visualforce page for your Aura Service Catalog Site so guest users have access to view and request catalog items. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132960e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132960e55 ">To set up Service Catalog site guest users:&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132960e55 ">
              <p>Permissions associated with the Service Catalog Site Builder </p>
              <p>AND</p>
              <p> Create
                and Set Up Experiences </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Profiles and Permission Sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132960e55 ">
              <a name="svc_site_guest_access_aura__image_wtq_4w1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="svc_site_guest_access_aura__image_wtq_4w1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132960e55 ">Aura Experience Sites</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132960e55 ">
              <a name="svc_site_guest_access_aura__image_qq1_mw1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="svc_site_guest_access_aura__image_qq1_mw1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/messaging_x.png" alt="X"></span>
              <strong>This article applies doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132960e55 ">LWR Experience sites, Salesforce sites, and externally built sites</td>

          </tr>
        </tbody>
      </table>

Before you begin, ensure you’ve set up guest users for Service Catalog. See [Set Up Service Catalog Guest Users](https://help.salesforce.com/s/articleView?id=service.svc_site_guest_users.htm&release=264.0.0&type=5 "Add Guest Users to your Aura or LWR Service Catalog Site.").

## Step I: Create a Visualforce Page

Use a Visualforce page to present your catalog items to guest users in your Service Catalog site.

1. From Setup, in the Quick Find box, enter and select **Visualforce Pages**.
2. From the Visualforce Pages Setup page, Click **New**.
3. For the Label field, enter a name.
4. Enable Available for Lightning Experience, Experience Builder sites, and the mobile app.
5. From the Visualforce Markup tab, enter this code.
    
    ```
    <apex:page showHeader="false" sidebar="false">
      <apex:includeLightning />
      <div id="item" />
        <script>
            $Lightning.use("runtime_service_servicecatalog:serviceCatalogLightningOut", function() {
              $Lightning.createComponent("runtime_service_servicecatalog:catalogItem",
                  {itemApiName: 'item_1708593530216_ItemFlow1'},
                  "item",
                  function(cmp) {
                    console.log("Item runner created");
                    // do some stuff
                  }
              );
            });
        </script>
    </apex:page>
    ```
6. Save your work.

## Step II: Set Your Site Access Setting

Grant your guest users access to the Visualforce page.

1. From Experience Workspaces, in Administration, enable Let guest users view asset files, library files, and CMS content available to the site.
2. From Experience Builder, in Settings, click the name of your guest user profile.
3. From the guest user profile Setup page, select the **Enabled Visualforce Page Access** quick action, and then click **Edit**.
4. Add Visualforce page you created to Enable Visualforce Pages
5. Save your work.

## Step III: Add the Visualforce Page to the Site

Connect the Visualforce Page to your Service Catalog site.

1. From Experience Builder, in the Home page, click ![Lightning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/community_builder_components_icon.png).
2. Select the Visualforce Page component and place it in the right column of the page.
3. Publish your changes.