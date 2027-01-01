---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8413de5373fb9b2b965e1e23df76091efaaba204ed042226629e0e40e590abd
title: Link to Your Enablement Site from App Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_add_link_to_mytrailhead_in_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_add_link_to_mytrailhead_in_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8305d2b5a8f1c11890ad7cb485fb49418f8f0320f1cc7a3d139980e98a8bcd55
description: If your enablement site’s authentication provider is Salesforce Identity for Enablement, you can give users easy access to your site by adding a link in App Launcher in Salesforce.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Link to Your Enablement Site from App Launcher

If your enablement site’s authentication provider is Salesforce Identity for Enablement, you can give users easy access to your site by adding a link in App Launcher in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15647e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">To read, create, update, delete, install, or
              uninstall connected apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p>Customize
                Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">To configure the authentication provider:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15647e63 ">Manage Site Settings</td>

          </tr>
        </tbody>
      </table>

1. Edit the connected app that you previously created for Salesforce Identity for Enablement authentication.
    1. From Setup, in the Quick Find box, enter Apps, and then select **App Manager**.
    2. Scroll to your connected app, and then select **Manage** from the app’s dropdown.
        
        ![App Manager page, showing the Sales Enablement Access connected app and highlighting the Manage option in the dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/connected_app_select_manage.png)
    3. Click **Edit Policies**.
    4. Under Basic Information, in the Start URL field, enter the URL for your enablement site, such as https://purealoe.my.trailhead.com.
    5. Save your changes.
2. Optionally, add an image to use for your connected app’s logo in the App Launcher.
    1. In App Manager, scroll to your connected app, and select **Edit** from the app’s dropdown.
        
        ![App Manager page, showing the Sales Enablement Access connected app and highlighting the Edit option in the dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/connected_app_select_edit.png)
    2. Under Basic Information, in the Logo Image URL field, enter the URL to the image to use for your connected app’s logo.

Now, App Launcher includes an entry so users can navigate directly to your enablement site.

#### See Also

- [Configure Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_configure_mytrailhead_identity.htm&release=264.0.0&type=5 "To set up Salesforce Identity for Enablement for your enablement site, first create a connected app in Salesforce. The connected app handles data sharing between your enablement site and Salesforce using OpenID Connect and OAuth 2.0—protocols that authenticate users and authorize access to data in your org. Finally, enter your connected app details on your enablement site.")