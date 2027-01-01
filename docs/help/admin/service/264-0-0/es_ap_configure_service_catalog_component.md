---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7124ab636eeabd84b71b28a44b811b86c820e6e0e9aa5083072e8f5507789fe
title: Configure the Employee Portal Service Catalog Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_ap_configure_service_catalog_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_ap_configure_service_catalog_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0fff947a234d547e139d98073c7a5f9bf9231fb2a4879f0ce022bddf0e361de
description: On the Alumni Portal site, customize the Service Catalog page by configuring the Employee Portal Service Catalog component. Alumni use this component to submit service requests.
products:
  - Service Cloud
release: "264"
---
# Configure the Employee Portal Service Catalog Component

On the Alumni Portal site, customize the Service Catalog page by configuring the Employee Portal Service Catalog component. Alumni use this component to submit service requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133642e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133642e55 ">To access the Employee Portal Service Catalog component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133642e55 ">ProductCatalogManagementCCPsl</td>

          </tr>
        </tbody>
      </table>

Before you configure the Employee Portal Service Catalog component, create service processes and sync them with Product Catalog Management. See [Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.service_process_studio.htm&type=5&language=en_US).

In Product Catalog Management, create a catalog and categories. Assign service processes or products to the categories. See [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&type=5&language=en_US).

You can add images to service processes. See [Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Next to the name of your Alumni Portal site, click **Builder**.
3. From Home, click **Service Catalog** in the builder page menu.
4. In the builder canvas, click **Employee Portal Service Catalog**.
5. Enter the record ID.
    
    The Record Id field is populated with {!recordId} by default. If you add the Employee Portal Service Catalog component to catalog pages and want the Record Id value to be automatically populated at runtime based on the user-selected catalog, retain {!recordId} as the value. If you add the component to any other page, enter the unique ID of a catalog in the Record Id field. See [Locate the Unique ID of a Record in Salesforce](https://help.salesforce.com/s/articleView?id=000385008&language=en_US&type=1).
6. In the Employee Portal Service Catalog window, type custom titles in the Component Title and All Services Tab Title fields.
    
    To configure other fields, see [Customize the Product-Browsing Experience](https://help.salesforce.com/s/articleView?id=ind.product_catalog_customize_products_list_view.htm&type=5&language=en_US).