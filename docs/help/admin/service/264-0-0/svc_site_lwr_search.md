---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b25af7943db26728076f5de296a9cb98a3bbf26e969d40db0dc0e0f5cc3f459
title: Set Up the Search Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_lwr_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_lwr_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e638f35b3042672d954c335261495a9e246e15a497200225c286b656b0b3fb7a
description: Build a standard search page and configure a search bar for your customers to search for catalog items in your site.
products:
  - Service Cloud
release: "264"
---
# Set Up the Search Page

Build a standard search page and configure a search bar for your customers to search for catalog items in your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d185829e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185829e55 ">To build and configure Service Catalog site pages and components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185829e55 ">Permissions and licenses associated with the LWR Service Catalog Site
              Builder</td>

          </tr>
        </tbody>
      </table>

1. From the Pages menu, click ![gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/community_builder_page_properties_gear.png).
2. From the Pages dropdown, click **\+ New Page.**
3. From the New Page window, set these configurations in the workflow.
    
    1. Select **Standard Page**.
    2. Select **Search**, and then click **Next**
    3. In the Name field, enter Service Catalog Search.
    4. Click **Create**.
    
    The Search page opens in the page editor.
4. Add the Search Bar component to the page.
    1. Click ![Lightning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/community_builder_components_icon.png) on the left sidebar, and enter Search Bar in the components search box.
    2. Select **Search Bar** and place it in the Header section of the page editor.
        
        This places a search page on each site page.
5. Add the Results Layout component to the page.
    1. Click ![Lightning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/community_builder_components_icon.png) on the left sidebar, and enter Results Layout in the components search box.
    2. Select **Results Layout** and place it in the center column of the page.
        
        The component properties panel opens.
    3. From the component property panel, under the Results Source dropdown, ensure **CRM Object** is selected.
    4. From Objects Included in the Search section, click the object listed.
        
        The Edit Tab Properties panel opens.
    5. From the Object dropdown, select **Service Catalog Item Definitions**.
    6. Ensure Publicly available is selected.
    7. Save your work.
6. From the builder navigation menu, click **Publish**.
    
    When you publish your site, it isn’t activated. Publishing only saves your completed work.