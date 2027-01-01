---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af19cb6c71fbd80b7f294aeee13660ebb4b1c7e8412f1edb2e29c41b5239a556
title: Get Geocodes for Addresses in Your Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_admin_automatically_get_geocodes_for_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_admin_automatically_get_geocodes_for_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29b4bad94236c8060c3ee7bc370688eeacee85da31a43defc553dd1b33e5b335
description: Geocodes help your sales and marketing teams find nearby prospects and assign territories and campaigns. After you activate a geocode rule, verify that geocodes were added to your accounts, contacts, and leads. Give your users access to related objects and fields so that they can review records.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Get Geocodes for Addresses in Your Records

Geocodes help your sales and marketing teams find nearby prospects and assign territories and campaigns. After you activate a geocode rule, verify that geocodes were added to your accounts, contacts, and leads. Give your users access to related objects and fields so that they can review records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions; Geocode rules also available in <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6924e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6924e69 ">To set up and activate data integration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6924e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6924e69 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6924e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- **[Verify That Geocodes Were Added to Records](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_verify_that_geocode_information_was_added_to_records.htm&release=264.0.0&type=5)**  
    Because geocode fields aren’t typically visible on a record, after you activate a geocode rule, we recommend verifying that geocodes were added to your records.
- **[Grant Permissions for Geocode Rules](https://help.salesforce.com/s/articleView?id=sales.data_integration_rules_geo_perms.htm&release=264.0.0&type=5)**  
    When you activate a geocode rule, give your users access to related objects and fields so that they can review new data.
- **[Geocode Data Integration Rules](https://help.salesforce.com/s/articleView?id=sales.data_integration_geo_rules.htm&release=264.0.0&type=5)**  
    Geocode rules update your accounts, contacts, and leads with geocodes.
- **[Geocode Fields and Accuracy](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_geocode_information_fields.htm&release=264.0.0&type=5)**  
    Geocode information identifies a location using a latitude, a longitude, and an accuracy rating. Geocode fields are available for standard addresses on accounts, contacts, and leads in Salesforce. Geocode fields aren’t visible on records, but you can view them using the Salesforce API.

#### See Also

- [Activate the Data Integration Rule for a Data Service](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&release=264.0.0&type=5 "Automatically match records to current information in a data service by activating a Lightning Data package rule, a geocode rule, or a company info rule. When a user edits a record by changing the value of a field used in matching, the rule updates the record. When a record is created, the rule looks for matches in the data service. Plus, you can fine-tune Lightning Data rules: Add a custom field you can use to identify records to update or to include in data assessments, while skipping other records.")