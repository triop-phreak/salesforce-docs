---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 241473ae1d789186d7ee448c6ebda44f695f128f58d82eb0d5f24af07d4f34a0
title: Set Up Your Site Navigation Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_nav_menu_lwr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_nav_menu_lwr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07c232ed71c11c4af2b734473b9aa57aa321f2cc8c592754a8231c632cec21c9
description: Add a site menu tab for Service Catalog to provide users quick access to browse your catalog items.
products:
  - Service Cloud
release: "264"
---
# Set Up Your Site Navigation Menu

Add a site menu tab for Service Catalog to provide users quick access to browse your catalog items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45600e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45600e55 ">To build and configure Service Catalog site pages and components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45600e55 ">Permissions and licenses associated with the LWR Service Catalog Site
              Builder</td>

          </tr>
        </tbody>
      </table>

Before you being, ensure the object visibility for SvcCatalogItemDef is set to **Default: On**.

1. Click the gear icon, and then select **Navigation**.
2. From the Default Navigation dropdown, click **Edit**.
    
    The menu editor opens.
3. Add the Service Catalog tab.
    1. Click **\+ Add Menu Item**.
    2. For Name, enter Service Catalog.
    3. For Type, select **Site Page**.
    4. For Site Page, **Network Data Category Detail**.
    5. For URL, enter **/categories/-**.
4. Optional: If you’re using Guest Users, select **Publicly Available**.
5. Click **Save Menu**.
    
    The Home page refreshes.
6. From the builder navigation menu, click **Publish** to save your navigation bar.
    
    When you publish your site, your site isn’t activated. Publishing only saves your completed work.