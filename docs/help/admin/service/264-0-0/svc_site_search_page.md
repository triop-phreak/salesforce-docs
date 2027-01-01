---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0087ca250fab563b09a732cd1e339238ae691f1422224d0c68f0c67a7d27530d
title: Configure the Search Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_search_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_search_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90227573d592c2d9fcab7d44261005a2a96ec7422a9f7519c1accf76017ca0f6
description: Configure the standard Search page and configure a search bar so your customers can search for catalog items in your site.
products:
  - Service Cloud
release: "264"
---
# Configure the Search Page

Configure the standard Search page and configure a search bar so your customers can search for catalog items in your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98080e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98080e55 ">To build and configure Service Catalog site pages and components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98080e55 ">Permissions and licenses associated with the Aura Service Catalog Site
              Builder</td>

          </tr>
        </tbody>
      </table>

The standard Search page is created and added to your site when you create your site with an Aura template. Take the steps to configure the page to support Service Catalog.

1. From the Pages menu, click ![gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/community_builder_page_properties_gear.png).
2. From the Pages dropdown, select **Search**.
    
    The Search page opens in the page editor.
3. From the Search page header, select the Global Search for Peer-to-Peer Communities component.
    
    The component property panel opens.
4. From the panel, under Autocomplete Search, locate **Objects in Autocomplete Results**.
5. Under Objects in Autocomplete Results, click **Add**.
    
    An object tile is added to the list of Objects in Autocomplete Results. The added object is random.
6. Click the added object tile, and then, from the Result Properties window, under the Object dropdown, select **Service Catalog Item Definitions**.
7. Ensure the Publicly Available checkbox is selected.
8. Save your work.
9. From the page editor, select the **Global Search Results** component.
    
    The component properties panel opens.
10. From the properties panel, under Objects Included in Search, click **Add**.
    
    An object tile is added to the list. The added object is random.
11. Click the added object tile, and then from the Result Properties window, under the Object dropdown, select **Service Catalog Item Definitions**.
12. Ensure the publicly available checkbox is selected, and then save your changes.
13. From the builder navigation menu, click **Publish** to save your work.
    
    When you publish your site, it isn’t activated. Publishing only saves your completed work.