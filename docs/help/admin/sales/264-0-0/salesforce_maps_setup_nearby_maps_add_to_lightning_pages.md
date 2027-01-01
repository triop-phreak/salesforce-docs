---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8338a76d822a11323a75b6c4deebab061c69f2ca70b591a6f99923b86969a375
title: Add Nearby Maps to Salesforce Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_nearby_maps_add_to_lightning_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_nearby_maps_add_to_lightning_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b56d0381936f6b1a02cfd6db305b1276d5967d35ea6a844b1da40327bb99bc24
description: Embed relevant, contextual nearby maps directly in records when you add a Salesforce Maps component to page layouts in Lightning Experience.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Add Nearby Maps to Salesforce Record Pages

Embed relevant, contextual nearby maps directly in records when you add a Salesforce Maps component to page layouts in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16685e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16685e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16685e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. If you don’t use enhanced domains, skip to the next step.
    
    Otherwise, from Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    
    Next to the Salesforce Maps package, click **Configure**. On the Advanced tab, select the option to use enhanced domains. Save your changes.
    
    ![Option to use enhanced domains in community sites](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_settings_nearby_maps_add_to_sites_enhanced_domains.png)
2. In Salesforce, open a record that you want a nearby map to, such as an account or a contact.
3. Click **Setup** | **Edit Page**.
    
    Lightning App Builder appears.
4. Under Components, scroll to Custom–Managed. Drag the **Maps Nearby Map** component to an area of the page layout where you want the map to appear.
    
    ![Maps Nearby Map component on the Account page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_settings_nearby_maps_add_to_lightning_pages.png)
5. If you use enhanced domains, skip to the next step.
    
    Otherwise, in Community Path, enter the domain name for your Salesforce My Domain followed by \--maps.vf.force.com.
    
    For example, the login URL for your Salesforce My Domain is https://northerntrailoutfitters.my.salesforce.com and your My Domain name is northertrailoutfitters. Enter the community path: https://northerntrailoutfitters--maps.visualforce.com
6. In Nearby Map, specify what you want to appear on the map.
    
    For example, to show the account’s marker in the center of the map, select **Default Account Billing**.
7. Save your changes.
    
    ![Nearby map on an account record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_settings_nearby_maps_add_to_lightning_pages_accounts.png)
    
    The nearby map appears on the record.