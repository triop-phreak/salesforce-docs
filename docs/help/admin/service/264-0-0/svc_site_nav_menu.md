---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a81ab5f88c7298a1f582bea3149dd0532cc50252e5e8ff1c01c45b4a1d642bc
title: Set Up Your Site Navigation Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_nav_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_nav_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 870e194a4d207b68583e9ff12fc3bbd9ce8314fe06da2a87e97c284adab95d91
description: Add site menu tabs for the Home, Service Catalog, and Service Catalog Requests pages so users have efficient navigation and access to these resources.
products:
  - Service Cloud
release: "264"
---
# Set Up Your Site Navigation Menu

Add site menu tabs for the Home, Service Catalog, and Service Catalog Requests pages so users have efficient navigation and access to these resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41539e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41539e55 ">To build and configure Service Catalog site pages and components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41539e55 ">Permissions and licenses associated with the Aura Service Catalog Site
              Builder</td>

          </tr>
        </tbody>
      </table>

1. Click **Settings**, and then select **Navigation**.
2. From the Default Navigation dropdown, click **Edit**.
    
    The Menu Editor opens.
3. Add the Service Catalog tab.
    1. Click **\+ Add Menu Item**.
    2. For Name, enter Service Catalog.
    3. For Type, select **Salesforce Object**.
    4. For Object Type, select **Service Catalog Item Definition**.
    5. For Default List View, select **Default**.
4. Optional: Add the Service Catalog Request tab.
    1. Click **\+ Add Menu Item**.
    2. For Name, enter Service Catalog Requests.
    3. For Type, select **Salesforce Object**.
    4. For Object Type, select **Service Catalog Request**.
    5. For Default List View, select **Default**.
5. Click **Save Menu**.
    
    The Home page refreshes.
6. To save all your changes, click **Publish** in the toolbar.

Proceed to [Launching Your Service Catalog Site](https://help.salesforce.com/s/articleView?id=service.svc_site_launch.htm&type=5&language=en_US).