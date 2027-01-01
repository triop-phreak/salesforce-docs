---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a798d0622d9ae527d87b2db4c88c34be739e9b99916a438003c9d4fc2c30cb9c
title: Create an Actionable List Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_create_list_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 862694a75ec4ebcd1fb2822d4560308c8c37e05ee7917c0ab97117ad6f38e333
description: Create an actionable list definition by using Data Processing Engine that helps you transform data available in your Salesforce org and write back the transformation results as a new dataset.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Actionable List Definition

Create an actionable list definition by using Data Processing Engine that helps you transform data available in your Salesforce org and write back the transformation results as a new dataset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4861e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4861e60 ">To create actionable list definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4861e60 ">
              <p>Actionable Segmentation permission set</p>
              <p>AND</p>
              <p>Data Pipelines Base User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration permission</p>
            </td>

          </tr>
        </tbody>
      </table>

You can create an actionable list definition by creating a Data Processing Engine definition from scratch or by using a predefined Data Processing Engine definition.

## Create a List Definition by Creating a Data Processing Engine Definition

When you create an actionable list definition, Data Processing Engine is launched so you can define cross-object join criteria to transform the data to the format you want. After you save, activate, and run the Data Processing Engine definition, a dataset is created. The newly created dataset is associated with the actionable list definition.

1. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
2. Click **New Data Processing Engine Definition**.
3. Enter a name for the list definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Enter a name that contains alphanumeric characters and begins with a letter.
4. Select an object for which you want to create the list definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Review the list of objects that you can use to create an actionable list definition in [Actionable Segmentation Objects](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_object_list.htm&release=264.0.0&type=5 "You can use a specific set of objects to create actionable list definitions. Let’s look at the list of objects that you can use to create actionable list definitions.").
5. Click **Next**.
6. Click **Launch Data Processing Engine Definition**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important The Data Processing Engine page opens, and you can view the list definition name that you entered. You can also view the data source node that was created for the object that you specified when creating the list definition. For example, if you selected the Account object when creating the list definition, the data source node is created with the name Account\_DS. ID and Name fields of this primary object are preselected and are mandatory. You can’t delete the data source node created for the primary object.
7. Create data source nodes for all the objects that are required to create the list definition. For example, to include Lead and Opportunity objects in the list definition, create two data source nodes, one for each of these objects.
8. Create joins, filters, and any other required nodes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important When creating an aggregated field by using the node of type Group and Aggregate, ensure that you group the aggregated field using the object Id field of the object that’s used to create the list definition.
9. Create input variables if necessary.
10. Create a writeback object.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important
    
    - When creating writeback objects, ensure that you select the Target Type **Save as dataset in Analytics**, and select the folder name as ActionableSegmentation.
    - In the Field mapping section, ensure that you map all the required fields that you want to include when creating actionable lists.
    - In the Field mapping section, you can’t map a field if it’s derived from one or more encrypted fields or if it’s derived from multiple fields (for example, Total Balance = Current Balance + Saving Balance).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important In the Field mapping section, you can’t map a field if it’s derived from multiple fields. For example, Total Balance = Current Balance + Saving Balance.
11. Save the definition.
12. Activate the definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note
    
    - Validate the definition to make sure that it’s correct and can be run. Any errors in the definition are highlighted when you activate a definition. Warnings are also provided. Warnings help you identify issues to fix or ignore.
    - You can’t update the data processing engine definition without deactivating the associated actionable list definition. Before reactivating any actionable list definition, ensure that you run the associated data processing engine definition to reflect the latest changes.
13. Run the definition.
14. To view the actionable list definition and the associated dataset name and status, from Setup, in the Quick Find box, enter Actionable Segmentation Settings, and then select **Actionable Segmentation Settings**.

## Create a List Definition by Using a Predefined Data Processing Engine Definition

Use Data Processing Engine definitions that have been previously created to ensure their availability when you plan to create actionable list definitions. Predefined Data Processing Engine definitions help you to create actionable list definitions quickly and easily.

1. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
2. Click **Use Existing Data Processing Engine Definition**.
3. Enter a name for the list definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Enter a name that contains only alphanumeric characters and begins with a letter.
4. Select an object for which you want to create the list definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Review the list of objects that you can use to create an actionable list definition in [Actionable Segmentation Objects](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_object_list.htm&release=264.0.0&type=5 "You can use a specific set of objects to create actionable list definitions. Let’s look at the list of objects that you can use to create actionable list definitions.").
5. Search for select a Data Processing Engine definition. Only the Data Processing Engine definitions meeting these criteria are listed:
    
    - The object that you selected in the previous step must match with one of the data source node objects of the Data Processing Engine definition that you plan to select here.
    - The process type must be Actionable List and the runtime platform must be CRM Analytics.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Learn how to create Data Processing Engine definitions that are compatible to create an Actionable List Definition in [Create Data Processing Engine Definitions for Actionable List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&release=264.0.0&type=5 "Create Data Processing Engine definitions that can be used to create actionable list definitions. Create, activate, and run Data Processing Engine definitions so that the datasets associated with these definitions are available for you to create new actionable list definitions.").
6. Save the actionable list definition.
7. To view the actionable list definition and the associated dataset name and status, from Setup, in the Quick Find box, enter Actionable Segmentation Settings, and then select **Actionable Segmentation Settings**.

## Create Data Processing Engine Definitions for Actionable List Definitions

Create Data Processing Engine definitions that can be used to create actionable list definitions. Create, activate, and run Data Processing Engine definitions so that the datasets associated with these definitions are available for you to create new actionable list definitions.

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then click **Data Processing Engine**.
2. Click **New**.
3. Enter the name and API name for the Data Processing Engine definition.
4. Specify the process type as Actionable List.
5. If you want to reuse this Data Processing Engine definition, save it as a template.
6. Click **Next**.
7. Click **CRM Analytics** as the runtime platform.
8. Click **Done**.
9. Create data source nodes for all the objects that are required to create the list definition. For example, if you want to include Lead and Opportunity objects in the list definition, then create 2 data source nodes for each of these objects.
10. Create joins, filters, and any other required nodes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important When creating an aggregated field by using the node of type Group and Aggregate, ensure that you group the aggregated field using the object Id field of the object that you plan to use to create the actionable list definition.
11. Create input variables if necessary.
12. Create a writeback object.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important
    
    - When creating writeback objects, ensure that you select the Target Type **Save as dataset in Analytics**, and select the folder name as ActionableSegmentation.
    - In the Field mapping section, ensure that you map all the required fields that you want to include when creating actionable lists.
    - In the Field mapping section, you can’t map a field if it’s derived from one or more encrypted fields or if it’s derived from multiple fields (for example, Total Balance = Current Balance + Saving Balance).
13. Save the definition.
14. Activate the definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note
    
    - Validate the definition to make sure that it’s correct and can be run. Any errors in the definition are highlighted when you activate a definition. Warnings are also provided. Warnings help you identify issues that you can choose to fix or ignore.
    - You can’t update the data processing engine definition without deactivating the associated actionable list definition. Before reactivating any actionable list definition, ensure that you run the associated data processing engine definition to reflect the latest changes.
15. Run the definition.
16. To view the newly created Data Processing Engine definition, from Setup, in the Quick Find box, enter Data Processing Engine, and then click **Data Processing Engine**.