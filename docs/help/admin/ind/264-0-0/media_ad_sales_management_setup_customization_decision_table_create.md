---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b5b389bfe63d49ed52a424e790111d896ab06bc0bb03162e32334e5ccd69a8c
title: Create Decision Tables for Media Plan Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f0c99e43a0ef155fbcf36265a04211897b80cb025e4adf153764fcd5911973
description: Admins must create the decision tables that drive the behavior of media plans. There is a parent decision table and a set of child decision tables. The source data or the rules of the decision tables are configured by uploading each decision tables respective .csv files.
products:
  - Media
release: "264"
---
# Create Decision Tables for Media Plan Customizations

Admins must create the decision tables that drive the behavior of media plans. There is a parent decision table and a set of child decision tables. The source data or the rules of the decision tables are configured by uploading each decision tables respective .csv files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24697e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24697e65 ">To create decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24697e65 ">Rule Engine Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. Ensure that you have prepared the .csv files for the decision tables.
    
    See [Media Plan Customization Decision Table Hierarchy and CSV Files](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_csv.htm&language=en_US).
2. Create these decision tables: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d24697e105-option" id="d24697e109">Parent Decision Table</th>

            <td style="vertical-align:top;" headers="d24697e105-desc d24697e109">
              <p>Name: ASM Metadata Header Rules</p>
              <p>API Name: ASM_Metadata_Header_Rules</p>
              <p>Application Usage: None</p>
              <p>Decision Table Type: Advanced</p>
              <p>Source: CSV</p>
              <p>Condition Column Name: DealType</p>
              <p>Condition Data Type: Text</p>
              <p>Condition Operator: Equals</p>
              <p>Result Column Name: FieldConfigurationDecisionTableAPIName</p>
              <p>Result Data Type: Text</p>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d24697e148-option" id="d24697e152">Child Decision Table 1</th>

            <td style="vertical-align:top;" headers="d24697e148-desc d24697e152">
              <p>Name: ASM Draft Grid Rules</p>
              <p>Application Usage: None</p>
              <p>Decision Table Type: Advanced</p>
              <p>Source: CSV</p>
              <p>Condition Column Name: QuoteLineItemActionType</p>
              <p>Condition Data Type: Text</p>
              <p>Condition Operator: Equals</p>
              <p>Result Column Name: ApplicableActions</p>
              <p>Result Data Type: Text</p>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d24697e188-option" id="d24697e192">Child Decision Table 2</th>

            <td style="vertical-align:top;" headers="d24697e188-desc d24697e192">
              <p>Name: ASM Draft FieldConfig Rules</p>
              <p>Application Usage: None</p>
              <p>Decision Table Type: Advanced</p>
              <p>Source: CSV</p>
              <p>Condition Column Name: QuoteLineItemActionType</p>
              <p>Condition Data Type: Text</p>
              <p>Condition Operator: Equals</p>
              <p>Result Column Name: HiddenFields</p>
              <p>Result Data Type: Text</p>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d24697e228-option" id="d24697e232">Child Decision Table 3</th>

            <td style="vertical-align:top;" headers="d24697e228-desc d24697e232">
              <p>Name: ASM Draft Amend Grid Rules</p>
              <p>Application Usage: None</p>
              <p>Decision Table Type: Advanced</p>
              <p>Source: CSV</p>
              <p>Condition Column Name: QuoteLineItemActionType</p>
              <p>Condition Data Type: Text</p>
              <p>Condition Operator: Equals</p>
              <p>Result Column Name: ApplicableActions</p>
              <p>Result Data Type: Text</p>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d24697e269-option" id="d24697e273">Child Decision Table 4</th>

            <td style="vertical-align:top;" headers="d24697e269-desc d24697e273">
              <p>Name: ASM Draft Amend FieldConfig Rules </p>
              <p>Application Usage: None</p>
              <p>Decision Table Type: Advanced</p>
              <p>Source: CSV</p>
              <p>Condition Column Name: QuoteLineItemActionType</p>
              <p>Condition Data Type: Text</p>
              <p>Condition Operator: Equals</p>
              <p>Result Column Name: HiddenFields</p>
              <p>Result Data Type: Text</p>
            </td>

          </tr>
        </tbody></table>
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)
    
    Important The .csv files that you have prepared for the parent decision table uses the API names of the child decision tables as output. We recommend you to use the exact child decision table named mentioned in the preceding tables. If you update the names of the child decision tables, then you must map the updated API names in the parent decision table.
    
    See [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&language=en_US).
3. Upload the .csv files that you've prepared for each decision table.
    
    See [Add CSV Data to Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_upload_csv_dt.htm&language=en_US).
4. Activate and refresh the decision tables.
    
    See [Activate a Decision Table](https://help.salesforce.com/s/articleView?id=ind.activate_decision_table.htm&language=en_US) and [Refresh a Decision Table](https://help.salesforce.com/s/articleView?id=ind.bre_refresh_decision_table.htm&language=en_US).

## Create an Ad Availability View Configuration Record for Parent Decision Table

Admins must create an ad availability view configuration to ensure that when a media planners, sales reps, and ad operations specialists open media plans, the parent decision tables are run to get the details of the quick actions available for each ad placement in the media plans and to decide the list of tabs that are displayed on the Line Item Configuration panel for each ad placement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24697e390">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24697e390 ">To create an Ad Availability View Configuration record:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24697e390 ">Media Cloud Designer permission set</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, search and select **Ad Availability View Configuration**.
2. Click New and enter these values:
    - Name: Enter a name that uniquely identifies the record.
    - Configuration Key: metadataRulesHeaderDTApiName
    - Configuration Value: Enter the API name of the parent decision table.
        
        If you have gone ahead with the API name recommended in a preceding table, then enter this value: ASM\_Metadata\_Header\_Rules.
    - Is Active: Selected
3. Save your changes.

## Change Derived Line Item Tag Source for Decision Tables

The child decision tables consist of the DerivedLineItemTag input field that supports a fixed set of values. The input field determines a media plan's ad placement product type. If you don't want to the fixed set of product type values in the decision table rules, you can replace the fixed values with values from an Ad Quote Line field. For example, if your company's implementation has a custom Ad Quote Line field that drives the behaviour ad placements in media plans, you can use the custom field to drive rules of the child decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24697e482">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24697e482 ">To create an Ad Availability View Configuration record:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24697e482 ">Media Cloud Designer permission set</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, search and select **Ad Availability View Configuration**.
2. Click New and enter these values:
    - Name: Enter a name that uniquely identifies the record.
    - Configuration Key: overrideDerivedProductTypeColumnDataSource
    - Configuration Value: Enter the developer name of the Ad Quote Line field.
    - Is Active: Selected
3. Save your changes.