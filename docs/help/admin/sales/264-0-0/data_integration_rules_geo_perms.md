---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd97c229b082c34f14c67760f26e040c3b256d6f05b3a781595a8fbdeafc51e8
title: Grant Permissions for Geocode Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_integration_rules_geo_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_integration_rules_geo_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abd56257c38bd0aa97726e3b56c2040c09eb6005852a816a9ca6a52c706a3f96
description: When you activate a geocode rule, give your users access to related objects and fields so that they can review new data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Grant Permissions for Geocode Rules

When you activate a geocode rule, give your users access to related objects and fields so that they can review new data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5001e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5001e66 ">To grant user permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5001e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/images/icon_tip.png)

Tip You can add geocode fields to a page layout using custom formula fields.

- Give users Read and Edit access to the account, contact, or lead object.
- On accounts, contacts, or leads, set field-level security to Visible and give users Read and Edit access to the Address field.

#### See Also

- [Activate the Data Integration Rule for a Data Service](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&release=264.0.0&type=5 "Automatically match records to current information in a data service by activating a Lightning Data package rule, a geocode rule, or a company info rule. When a user edits a record by changing the value of a field used in matching, the rule updates the record. When a record is created, the rule looks for matches in the data service. Plus, you can fine-tune Lightning Data rules: Add a custom field you can use to identify records to update or to include in data assessments, while skipping other records.")
- [Verify That Geocodes Were Added to Records](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_verify_that_geocode_information_was_added_to_records.htm&release=264.0.0&type=5 "Because geocode fields aren’t typically visible on a record, after you activate a geocode rule, we recommend verifying that geocodes were added to your records.")