---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20ac9d890c8fd11af479992798fe37cf27dd2ae3bbd43b882042b4e91c24dc38
title: Set Up Price Protection Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup-price-protection-program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup-price-protection-program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d374634bbf83d4f04bd939f5059443e6c13f78c23bb803e605db0e04267950
description: To create a Price Protection program, define pricing terms and benefits, process price protection claims, and enable Price Protection in Setup. When Price Protection is enabled, you can use predefined templates for the data processing engine, context definition, and Business Rules Engine expression sets.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up Price Protection Program

To create a Price Protection program, define pricing terms and benefits, process price protection claims, and enable Price Protection in Setup. When Price Protection is enabled, you can use predefined templates for the data processing engine, context definition, and Business Rules Engine expression sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with Price Protection enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41223e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">To enable the feature</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">To create profiles and permission sets</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">To assign permission sets</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">To create users</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41223e63 ">
              <p style="margin-bottom:0;">Manage Internal Users</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable Price Protection in Setup.
2. Assign necessary permission sets to admins and users.
3. Enable and configure Data Pipelines for data processing.
4. Assign necessary permissions to data intergration users for DPE processing.
5. Configure Data Processing Engine (DPE), Business Rules Engine (BRE), and Context Service.

- **[Enable Price Protection](https://help.salesforce.com/s/articleView?id=xcloud.chrm-enable-price-protection-pref.htm&release=264.0.0&type=5)**  
    Turn on Price Protection in Setup to create price protection programs, define pricing terms and benefits, and process Price Protection claims.
- **[Assign Permissions Sets](https://help.salesforce.com/s/articleView?id=xcloud.chrm-assign-perms-pp.htm&release=264.0.0&type=5)**  
    Give your admins access to Price Protection by assigning a permission set license and permission sets to them. With this license, users can access Price Protection features and objects such as Price Protection Execution Line items, Product Detected Price Changes, and Rebate Claims.
- **[Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.enable-data-pipelines.htm&release=264.0.0&type=5)**  
    To create and run Data Processing Engine definitions, enable Data Pipelines. With Data Pipelines, you can query and compute the data available in your Salesforce org.
- **[Set up Business Rules Engine](https://help.salesforce.com/s/articleView?id=xcloud.set-up-bre.htm&release=264.0.0&type=5)**  
    Configure your users to use Business Rules Engine and assign permission sets so that the users can access expression sets and lookup tables.
- **[Enable Context Service](https://help.salesforce.com/s/articleView?id=xcloud.enable-context-service.htm&release=264.0.0&type=5)**  
    Simplify the sharing and consumption of business application data by using Context Service. Context Service is a general module that connects applications and procedures. It makes it easy to find and use data across different industry clouds at every step of the process.
- **[Transit Time in Price Protection](https://help.salesforce.com/s/articleView?id=xcloud.chrm_price_protection_transit_time.htm&release=264.0.0&type=5)**  
    Transit Time tracks expected movement durations for partner inventory between locations. Price Protection calculations include in-transit inventory to ensure accurate claims and maintain financial traceability.
- **[Manage Data Processing Engine Definitions for Price Protection](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-manage-dpe-def.htm&release=264.0.0&type=5)**  
    Clone and use the data processing engine definitions for Price Protection as-is, extend them to meet your business needs, or create definitions from scratch. To use a definition, you must activate it.
- **[Price Protection Warnings](https://help.salesforce.com/s/articleView?id=xcloud.pp_warnings.htm&release=264.0.0&type=5)**  
    Price protection warnings automatically flag potential issues with claims by checking ledger statuses, transaction dates, reconciliation (PIIR) status, and pending ship and debit claims. These warnings require no setup. To clear a warning, resolve the underlying issue, and rerun the DPE. The updated status appears on a page refresh.