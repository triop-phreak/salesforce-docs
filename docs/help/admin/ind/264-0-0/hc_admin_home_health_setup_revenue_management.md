---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 998bae4e70936c6c8b3d7deaa68ab409382e81b1df81c495319bc36113bb5324
title: Set Up Revenue Cloud for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_revenue_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_revenue_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df7668f13c959038b140a7479716f47346289fc4e56f746ac9d06328ec63caa7
description: Enable Revenue Cloud and set up Product Catalog Management and Salesforce Pricing to streamline how you manage products, catalogs, and pricing.
products:
  - Health
release: "264"
---
# Set Up Revenue Cloud for Home Health

Enable Revenue Cloud and set up Product Catalog Management and Salesforce Pricing to streamline how you manage products, catalogs, and pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Enable Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.configure_transaction_management_settings.htm&type=5&language=en_US) and complete the basic setup such as setting up quotes, turning on instant pricing, enabling Salesforce Pricing, and turning on Add Estimated Taxes to Quotes and Orders.

- **[Set Up a Pricing Procedure for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_pricing_procedure.htm&release=264.0.0&type=5)**  
    Use Salesforce Pricing and create a pricing procedure to help your care coordinators calculate the final net price of a home healthcare product or service availed by a patient. Pricing procedures are customizable, ordered stacks of pricing elements that call appropriate lookup tables to perform the pricing calculations. Transform all pricing policies established by your business into pricing procedures.
- **[Set Up Catalogs, Categories, and Products for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_product_catalog.htm&release=264.0.0&type=5)**  
    Set up Product Catalog Management and create a diverse portfolio of catalogs, categories, and products for home healthcare. Streamline product setup and reduce redundancy by using attributes and classifications when you configure products.
- **[Map Products to Work Types for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_map_product_with_worktype.htm&release=264.0.0&type=5)**  
    Boost your care resource's efficiency and maintain consistent business processes by linking products to work types. Work types represent the various home healthcare services that your company offers, and products are the essential items needed for these services. Use the Product Required object to match products with work types, and make sure that your care resources have the necessary items during home visits.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management.htm&type=5&language=en_US)