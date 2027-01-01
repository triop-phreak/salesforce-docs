---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2efd27d32daf9eb21235e74a7d570c853b89d7897b46fa050c3d22ccaecb74e8
title: Edit the Field Mapping for a Data Integration Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ddc_data_integration_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f57ec08c3995b5088bc99917404314f2af346ed67ac54d78d08e07264a95dd6
description: To help ensure that your records and reports are accurate, check the field mapping when you activate a data integration rule. Some Lightning Data rules let you keep or overwrite field values when new data is available.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Edit the Field Mapping for a Data Integration Rule

To help ensure that your records and reports are accurate, check the field mapping when you activate a data integration rule. Some Lightning Data rules let you keep or overwrite field values when new data is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6020e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6020e66 ">To edit field mapping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6020e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The data service provider determines a rule’s default field mapping.

1. In Setup, use the Quick Find box to find **Data Integration Rules**. Select the rule you want to look at, and then click **Edit Field Mapping**.
2. On the Match tab, look at the fields used to match your records to fields in the data service. If a data service field isn’t correctly mapped to the standard object, select a different standard object field.
    
    For example, suppose that the data service field City is mapped to the account field Billing City, but you use Shipping City in account addresses. Change Billing City to Shipping City.
    
    ![Field mapping settings in Match tab. Dropdown menu under Account fields shows current selection Billing City being changed to Shipping City.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/field_mapping_example_billing_city.png)
3. If the rule can update fields, the settings include an Update tab. Click **Update** and look at the fields that can be updated with new data when the rule runs. Check that each data service field is correctly mapped to a Salesforce standard object field. If needed, select different standard object fields and add or remove fields to update.
    
    ![Field mapping settings for updating records, with a column for data service fields, another column for standard object fields, and buttons for adding and removing fields. Change mappings by selecting different fields in the standard object column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_integration_field_mapping_add_field.png)
    
    You can add, remove, or change up to 12 mappings at a time before saving.
    
    Rules that support data updates determine a record’s data status using the standard object field values in the update mapping. The data service fields used to match records and the fields used to update them can differ.
4. If you use a Lightning Data rule that updates fields via custom object lookups, you can update a field automatically when new data is available. First enable history tracking for the field, and then select **Overwrite**.
    
    ![Field mapping settings for updating records, with options for keeping or overwriting data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_integration_field_mapping_keep_or_overwrite.png)
    
    You can't overwrite data from company info or geo rules.

#### See Also

- [Track Field History for Standard Objects](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&type=5&language=en_US)