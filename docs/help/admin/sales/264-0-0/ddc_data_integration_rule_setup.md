---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d7a287ac2fa8b1362cb1a4af64f1663e1df510a2c98058e80418adc8cf55611
title: Activate and Configure Data Integration Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ddc_data_integration_rule_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ee7b61a9a15108ff295ebc5bfa4f44f0e829b47c85cc8599b824dca8d87a7f3
description: Activate data integration rules, map fields in your records to fields from a data service, and configure page layouts so that your sales team can view third-party data and update records.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Activate and Configure Data Integration Rules

Activate data integration rules, map fields in your records to fields from a data service, and configure page layouts so that your sales team can view third-party data and update records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2708e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2708e66 ">To activate or deactivate data integration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2708e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- **[Activate the Data Integration Rule for a Data Service](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&release=264.0.0&type=5)**  
    Automatically match records to current information in a data service by activating a Lightning Data package rule, a geocode rule, or a company info rule. When a user edits a record by changing the value of a field used in matching, the rule updates the record. When a record is created, the rule looks for matches in the data service. Plus, you can fine-tune Lightning Data rules: Add a custom field you can use to identify records to update or to include in data assessments, while skipping other records.
- **[Edit the Field Mapping for a Data Integration Rule](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_field_mapping.htm&release=264.0.0&type=5)**  
    To help ensure that your records and reports are accurate, check the field mapping when you activate a data integration rule. Some Lightning Data rules let you keep or overwrite field values when new data is available.
- **[Things to Know About Configuring and Activating Data Integration Rules](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_understanding_field_mapping.htm&release=264.0.0&type=5)**  
    Review considerations for configuring and activating data integration rules, including rules in Lightning Data packages and rules for adding geocodes and company information from Dun & Bradstreet.
- **[Integration Rule Info Fields](https://help.salesforce.com/s/articleView?id=sales.integration_rule_info_fields.htm&release=264.0.0&type=5)**  
    Integration Rule Info fields are available in reports.