---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01f190b53b9aa74514bdbb93a8b552eaaf1de91e92ab18e3f98ebee6338c8b04
title: Use Third-Party Data to Update and Add Records to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_integration_update_and_import_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_integration_update_and_import_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 150d07160bf38dae54b39f51319bfcbb93e32c874adac504edfc347516ca3890
description: A rule set up by your Salesforce admin compares your accounts, contacts, and leads to data from Lightning Data. Depending on how your admin sets up the rule, your records are updated as information changes. Or your admin can give you purchase credits to import Lightning Data records to add to Salesforce as accounts.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Use Third-Party Data to Update and Add Records to Salesforce

A rule set up by your Salesforce admin compares your accounts, contacts, and leads to data from Lightning Data. Depending on how your admin sets up the rule, your records are updated as information changes. Or your admin can give you purchase credits to import Lightning Data records to add to Salesforce as accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5956e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5956e66 ">To update records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5956e66 ">Edit on accounts, contacts, leads, and Read on the custom and external objects
              included in a data package</td>

          </tr>
        </tbody>
      </table>

- **[Check for New Data Matched to a Record](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_company_info_rule_status.htm&release=264.0.0&type=5)**  
    Look at the data status to see whether a data service has new data matched to an account, contact, or lead.
- **[Refine Your Search for Companies to Import](https://help.salesforce.com/s/articleView?id=sales.lightning_data_search.htm&release=264.0.0&type=5)**  
    Narrow your Discover Companies search results to the most ideal prospects.