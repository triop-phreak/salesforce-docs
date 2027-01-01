---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af4a7eeb25cd808ec9e3383704c7f1997e0fb1a21f7ad31294a353834d5f42f2
title: Create Catalog Categories for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_catalog_categories_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_catalog_categories_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3019b9cc27d3cebc9394838453e2442d850565d486ab00eaa089950afaff8d9
description: Group the service process products in your service catalog. Create catalog categories for service process products based on the line of business that they’re relevant for.
products:
  - Financial Services
release: "264"
---
# Create Catalog Categories for Service Processes

Group the service process products in your service catalog. Create catalog categories for service process products based on the line of business that they’re relevant for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91412e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91412e72 ">To create catalog categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91412e72 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

In this example, as we cater to the service process products across both the retail banking and wealth management lines of business, create a category for each line of business.

1. From the App Launcher, find and select **Product Catalog Management**.
2. Click **Catalogs**.
3. On the catalogs list view page, click **CatalogOfServiceProcesses**.
4. Click **Categories**.
5. Click **Create Category**.
6. Enter the values for these fields:
    1. Enter Retail Banking as the name.
        
        The Catalog field is automatically populated with the catalog name.
    2. Enter A catalog category that groups the retail banking service process products as the description.
7. Save your changes.
8. Similarly, create a category with the name Wealth Management to group the wealth management service processes.
    
    Here are the categories for retail banking and wealth management.![retail banking and wealth management categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/catalog_categories_new.png)

#### See Also

- [Create Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&type=5&language=en_US)