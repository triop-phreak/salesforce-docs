---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8d9767b7c0c7b7e13630df4b98b93a59853ff45767ed3b141b1d3241d6c7f24
title: Use Third-Party Data Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ddc_data_integration_rule_third_party_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_third_party_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db370a020f47753a0abade2288d93b3da20ce62ae993f7b5591eb432fdbe5dce
description: Use Lightning Data packages and Geocode and Company Info rules to update and add to your records.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Use Third-Party Data Services

Use Lightning Data packages and Geocode and Company Info rules to update and add to your records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions; Geocode rules also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2080e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2080e69 ">To install a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2080e69 ">Download AppExchange Packages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2080e69 ">To activate and configure data integration rules for third-party data
              services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2080e69 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2080e69 ">To run or access a data assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2080e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Get Geocodes for Addresses in Your Records](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_admin_automatically_get_geocodes_for_addresses.htm&release=264.0.0&type=5)**  
    Geocodes help your sales and marketing teams find nearby prospects and assign territories and campaigns. After you activate a geocode rule, verify that geocodes were added to your accounts, contacts, and leads. Give your users access to related objects and fields so that they can review records.

#### See Also

- [_AppExchange_: Lightning Data](https://appexchange.salesforce.com/appxStore?type=Data)
- [Geocode Data Integration Rules](https://help.salesforce.com/s/articleView?id=sales.data_integration_geo_rules.htm&release=264.0.0&type=5 "Geocode rules update your accounts, contacts, and leads with geocodes.")
- [Check the Match Rates for a Data Service](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_admin_clean_vitals.htm&release=264.0.0&type=5 "Monitor the percentage of your records that data integration rules have matched to a record in data services. When records are matched, the data service can update them.")