---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b37bd4714189570bb7da2c028e92a195e39ddad5ecf7e17816366324aa467f9
title: Write Recipe Output to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_output_results_dc.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b47fd4388f0d1309500848b63aa52810b8efc86580e190c9828edfa070721fc7
description: Use the Data Prep output node in CRM Analytics to save your prepared data as Data 360 data lake object (DLO)s, data model object (DMO)s, and semantic models. After your data is in Data 360, you can create calculated insights and Data 360 reports and dashboards.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Write Recipe Output to Data 360

Use the Data Prep output node in CRM Analytics to save your prepared data as Data 360 data lake object (DLO)s, data model object (DMO)s, and semantic models. After your data is in Data 360, you can create calculated insights and Data 360 reports and dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70366e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70366e47 ">To manage and create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70366e47 ">Edit CRM Analytics Dataset Recipes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70366e47 ">To view <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70366e47 "><span>Data 360</span> User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remain unchanged.

For information on limits, see [Write To Data 360 Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&release=264.0.0&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Enable Data 360 to create and use DLOs.

A recipe created to write output to Data 360 can only contain 3 node types, input nodes, filter nodes, and output nodes. Perform any other necessary data prep on the data in a separate recipe first.

To write out to multiple objects, from one recipe, add an input, filter it, and write it out, and then repeat as necessary. At run time, the recipe job processes each set of input and output nodes sequentially.

![A recipe with multiple input and output nodes to write to different data lake objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_integrated_wdc_multi_output.png)

You can only use existing CRM Analytics datasets as input sources. You can't use input directly from external connectors or data sync objects.

## Enable the Write to Data Cloud Features

1. From Setup, in the Quick Find box, enter Analytics, select **Analytics**, and then **Settings**.
2. Select **Enable CRM Analytics recipe to write output dataset to Data Cloud**.
    
    This enables the **Data Cloud** option available in the Output node for creating new DLOs or writing to exising DLOs.
3. Select **Enable CRM Analytics recipe to create data model objects when writing to Data 360**.
    
    This enables the **Create Data Model Object (DMO)** option when creating a new DLO.
4. Select **Enable CRM Analytics recipe to create semantic models when writing to Data 360**.
    
    This enables the **Create Semantic Model** option when creating a new DLO and a new DMO.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

Starting in Winter '27, you can write recipe output to Data 360 in Government Cloud.

## Create Data 360 Output

1. In Data Manager, click **Recipes**.
2. Open an existing recipe or click **New Recipe**.
3. In the recipe editor, after adding an input node and an optional filter node, select the add node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_add_node.png)).
4. For the node type, select **Output**.
    
    ![The Add Node window shows all possible nodes that you can add, including the output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_node_output_wdc.png)
5. To create a DLO, for Write To, select **Data Cloud**.
    
    ![The Data 360 option for Write To in an output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_output_dc.png)
    
    1. Enter the DLO name, and optionally, the DLO API name.
        
        If no DLO exists with this name, the recipe creates one. If you don’t specify the DLO API name, node creation generates a unique value.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)
        
        Warning If the DLO exists, the recipe overwrites it. Make sure that you use a unique name if you don’t want to overwrite an existing DLO.
    2. Select one or more Data 360 data spaces.
        
        You can add up to 5 data spaces.
    3. Select the DLO category.
        
        ![The Data 360 DLO category selection for Write To in an output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_output_dc_category.png)
    4. Select the primary key for the DLO from the input fields.
        
        Any text field can be the primary key as long as the field doesn't contain empty values. Select a field that is a unique identifier.
6. To create a new DMO with the DLO, select **Create Data Model Object (DMO)**.
    
    ![The create a data model object and create a semantic model selections for Data 360.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_output_dc_dmo_sm.png)
    
    1. Enter the DMO name.
    2. To create a new semantic model with the DLO and DMO, select **Create Semantic Model**.
    3. Enter the semantic model name.
7. To update an existing DLO, for Write To, select **Existing DLO**.
    
    ![The Existing DLO option for Write To in an output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_output_dc_existingDLO.png)
    
    1. Select the operation: Append, Upsert, or Delete.
    2. Select a Data Lake Object to run the operation on.
        
        The append operation adds all data from the input to the existing DLO. Appending can duplicate records. The upsert operation appends data from the input to the DLO if new, and overwrites existing rows when they match. The delete operation removes input data from the existing DLO when existing rows match.
        
        The data space and primary key values default to the existing DLO values and aren't editable.
        
        Both Home and Companion Data 360 orgs support these operations.
8. Verify the results in the Preview panel.
    
    If **Apply** is disabled, check that you have values for every output field and that the recipe input is a CRM Analytics dataset.
9. Click **Apply**.
10. Save and run the recipe to generate one or more Data 360 DLOs.

Schedule the recipe to run at regular intervals or based on other data sync events. You can view the recipe output in Data 360, on the Data Lake Objects tab.

**Considerations for DLO creation:**

- Multi-value fields in CRM Analytics datasets convert to text fields in the Data 360 DLO.
- Recipes fail validation during creation in these situations:
    - The DLO API name exceeds 40 characters. The name can't contain . characters.
    - An API name of any field in the CRM Analytics dataset contains \_\_c.
    - An API name of any field in the CRM Analytics dataset is a duplicate of a field in the Data 360 DLO.
    - The number of fields in the CRM Analytics dataset exceeds 1050.
    - The number of fields of a specific type exceeds 800.
- DLO field names have a `__c` suffix. For example, the `sku` is `sku__c`.
- After the recipe associates a DLO with a data space, you can't remove the DLO from the data space in the recipe editor. After the recipe creates successfully, you can add data spaces to the output node as needed.
- The input dataset can't contain columns with these names, as they're reserved keywords in Data 360:
    - DataSource
    - DataSourceObject
    - InternalOrganization
    - cdp\_sys\_PartitionDate
    - cdp\_sys\_SourceVersion
    - cdp\_sys\_record\_currency
    - KQ\_<PrimaryKey>

**Working with Home Orgs and Companion Orgs**

The CRM Analytics recipe creates and updates the DLO and DMO in your Data 360 home org, even though the recipe can run in the home org or any Data Cloud One companion org. Always verify that the data objects were created and output correctly in your home org. The recipe creates the semantic model in org where it runs.

If the objects aren’t visible in the home org, verify that the recipe ran and completed successfully.

The recipe shares the DLO and DMO to the selected data space when it's created. To use the data in companion orgs, sync your data space to your companion orgs for DMO visibility and use.

For more information on companion orgs, see [Access Data Cloud One from a Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Data Objects in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&language=en_US)
- [_Salesforce Help_: Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&language=en_US)