---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1d38f305b93e8f6cf066eac78ea7be8ec45a5d535292e0d485fe08048676cbd
title: Activate the Data Integration Rule for a Data Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ddc_data_integration_rule_activating.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b90cadb346c3d6dabec8890cbd83d4a46053cb0f4f4cf4ab6f6b707ef69e182c
description: "Automatically match records to current information in a data service by activating a Lightning Data package rule, a geocode rule, or a company info rule. When a user edits a record by changing the value of a field used in matching, the rule updates the record. When a record is created, the rule looks for matches in the data service. Plus, you can fine-tune Lightning Data rules: Add a custom field you can use to identify records to update or to include in data assessments, while skipping other records."
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Activate the Data Integration Rule for a Data Service

Automatically match records to current information in a data service by activating a Lightning Data package rule, a geocode rule, or a company info rule. When a user edits a record by changing the value of a field used in matching, the rule updates the record. When a record is created, the rule looks for matches in the data service. Plus, you can fine-tune Lightning Data rules: Add a custom field you can use to identify records to update or to include in data assessments, while skipping other records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9816e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9816e66 ">To activate or deactivate data integration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9816e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Each data service includes an external object used for updating and importing records and a data integration rule that identifies matches with your Salesforce records. Some data services also include a custom object that contains more data.

Regardless of whether a rule is activated, users can view rule status and manually update a record at any time.

1. In Salesforce Classic, new data isn’t displayed on records by default. If your users use Salesforce Classic, add the Data Integration Rules related list to the page layouts for accounts, contacts, and leads.
2. Assign object permissions to users.
    
    The object permissions required depend on the rule. For details, contact the data service provider.
3. In Setup, use the Quick Find box to find **Data Integration Rules**.
4. Select the rule settings you want.
    
    Update all records
    
    When you deselect this option, the rule runs only on records that are added or edited.
    
    Before selecting **Update all records**, first test the rule. With the option deselected, save the rule settings and update a few records manually. If the updates are made, select the option and save the settings again. When you select this option, the rule runs under the following conditions.
    
    - When you first activate the rule, it runs on all records. If you have more than 10 million records on an object—account, contact, or lead—the rule doesn’t run.
    - After the rule is activated, it runs on records that are added or edited. It also runs on all records periodically, at the frequency determined by the data service provider, unless it’s a geocode rule.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/images/icon_note.png)
    
    Note When the **Update all records** option is selected, a rule doesn’t necessarily run immediately after you edit the rule’s field mapping or match score. To run the rule immediately, deactivate the rule, change the settings, and reactivate the rule.
    
    When the following options are selected, they’re applied whether the rule updates the records or users update the records manually.
    
    Bypass triggers
    
    Triggers on the object are bypassed. However, triggers on the related custom object aren’t bypassed.
    
    Bypass workflows
    
    Workflow rules and workflows created via Process Builder are bypassed. However, workflow rules and workflows on the related custom object aren’t bypassed.
    
    Leave last-modified information unchanged
    
    The values of the LastModifiedById and LastModifiedDate fields on records aren’t updated. The SystemModstamp field is always updated, regardless of this setting.
    
    However, if there's a custom triggered automation modifying a record at the same time as an integration rule, the LastModifiedById is updated to "Data.com User".
5. Save the rule settings.
6. Review the field mapping for the rule to ensure that the data service fields are correctly mapped to your Salesforce object's fields.
7. To specify which records you want a Lightning Data rule to run on, create a custom field.
    
    1. Create a checkbox field, and name it according to the pattern LD\_USE\_Data Source Name. To find the data source name, in Setup, enter External Data Sources, and look for the name under the External Data Source column. Use the exact data source name, including uppercase and lowercase letters.
    2. Label the field using one of these patterns: Match Using Data Service Provider Name or Enrich Using Data Service Provider Name. The data _service_ provider name is different from the data _source_ name.
    3. Add the field to the layout for the object targeted by the rule.
    
    The rule runs on records with the checkbox selected, and skips the rest. To select or deselect the checkbox on many records at one time, use Data Loader.
8. Activate the rule.

#### See Also

- [_AppExchange_: Lightning Data](https://appexchange.salesforce.com/appxStore?type=Data)
- [Edit the Field Mapping for a Data Integration Rule](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_field_mapping.htm&release=264.0.0&type=5 "To help ensure that your records and reports are accurate, check the field mapping when you activate a data integration rule. Some Lightning Data rules let you keep or overwrite field values when new data is available.")
- [About Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US)