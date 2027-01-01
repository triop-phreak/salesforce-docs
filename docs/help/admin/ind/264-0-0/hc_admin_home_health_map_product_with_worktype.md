---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6d4ba619566cea0ec2f87e520a822d96c3bd42b9d1884241946a9fdea8d3b36
title: Map Products to Work Types for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_map_product_with_worktype.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_map_product_with_worktype.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dde7a354c27d87a346bf49fe6794776b0ff1e280921ed7716f913846d5df1ef1
description: Boost your care resource's efficiency and maintain consistent business processes by linking products to work types. Work types represent the various home healthcare services that your company offers, and products are the essential items needed for these services. Use the Product Required object to match products with work types, and make sure that your care resources have the necessary items during home visits.
products:
  - Health
release: "264"
---
# Map Products to Work Types for Home Health

Boost your care resource's efficiency and maintain consistent business processes by linking products to work types. Work types represent the various home healthcare services that your company offers, and products are the essential items needed for these services. Use the Product Required object to match products with work types, and make sure that your care resources have the necessary items during home visits.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177635e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177635e62 ">To map products to work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177635e62 ">
              <p>Manage Product Catalog</p>
              <p>or</p>
              <p style="margin-bottom:0;">Manage Home Health</p>
            </td>

          </tr>
        </tbody>
      </table>

**Prerequisite**: Configure the right set of products and work types for Home Health in your org.

1. From the App Launcher, find and select **Products Required**.
2. Click **New**.
3. Select **Work Type** as the parent record, and then select the work type record that you want to map.
4. From Product Required, select the product that you want to map.
5. Enter the quantity and unit of measure.
6. Save your changes.
    
    The work type and product are linked.
7. Similarly, map all the products required for the work type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can also add the required products to a work type by using the Products Required related list on the Work Type page. However, before you begin, make sure that you add the related list to the Work Type page layout. From Setup, go to Object Manager, open the Work Type object, and add the related list to the page layout.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)