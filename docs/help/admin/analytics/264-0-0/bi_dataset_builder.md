---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7975f8810b1845b7eeee6f69b835be39abb886edeff7f4dc1f438baece3277aa
title: Design a Simple Dataset with Dataset Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dataset_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fea3eee88cf18651fc47bfaa69853363910fed6045a9221595243fcd6794b15
description: Use Dataset Builder to create a single dataset based on data from one or more related Salesforce objects. Dataset Builder adds the instructions for building the dataset to the specified dataflow. The dataset is created the next time the dataflow runs, and refreshes each time the dataflow runs thereafter. To edit the dataflow, use the Dataflow Editor.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Design a Simple Dataset with Dataset Builder

Use Dataset Builder to create a single dataset based on data from one or more related Salesforce objects. Dataset Builder adds the instructions for building the dataset to the specified dataflow. The dataset is created the next time the dataflow runs, and refreshes each time the dataflow runs thereafter. To edit the dataflow, use the Dataflow Editor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136486e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136486e44 ">To access the dataset builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136486e44 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

1. On the home page or on an app page, click **Create** | **Dataset**.
2. Click **Salesforce Data**.
    
    The New Dataset dialog opens.
    
    ![The new dataset dialog asks for a dataset name and the name of the dataflow to add the dataset to](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_builder_new.png)
3. Enter a name for the dataset.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you enter a dataset name that is already used, when you create the dataset, Dataset Builder appends a number to the dataset name. For example, if you entered MyOpportunities, Dataset Builder creates MyOpportunities1. The dataset name can’t exceed 80 characters.
4. Select a dataflow to add the transformations to. You can select an existing dataflow, or a new dataflow.
    
    1. To add the transformations to an existing dataflow, select **Add to existing dataflow**, and then select the dataflow from the list.
    2. To add the transformations to a new dataflow, select **Add to new dataflow**, and then enter a name for the new dataflow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The option to add to a new dataflow is only available if you have enabled data sync in your org. See [Enable Data Sync and Connections](https://help.salesforce.com/articleView?id=bi_integrate_enable_replication.htm&type=5&language=en_US).
5. Click **Next**.
    
    Dataset Builder opens inside the Dataflow Editor.
    
    ![The dataset builder displays a list of all objects that you can select as the root object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dataset_builder_select_root.png)
6. Select the root object.
    
    The root object is the lowest level child object that you can add to the canvas. After you select the root object, you can add only parent objects of the root object—you can’t add its child objects. To change the root object, refresh the page and start over.
7. Hover over the root object, and then click ![Add button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dataset_builder_plus_icon.png).
    
    The Select Fields dialog box appears. By default, the Fields tab appears.
    
    ![The Fields tab shows a list of all fields from which you can extract data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dataset_builder_select_fields.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note You can view this dialog box for any object included in the canvas.
8. In the Fields tab, select the fields from which you want to extract data.
    
    To locate fields more quickly, you can search for them or sort them by name or type.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Select at least one field for each object that you add to the canvas. If you add an object and don’t add any of its fields, the dataflow fails at run time.
9. In the Relationships tab, click **Join** to add the related objects to the canvas.
    
    When you add a related object, the related object appears on the canvas.
    
    ![The canvas shows all related objects that you select in the Relationships tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dataset_builder_related_objects_selected.png)
10. To remove a related object, click **Delete**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)
    
    Warning When you delete a related object, you also delete all objects that descend from the related object. For example, if you delete Account shown below, you delete the branch that contains Account and User.
    
    ![The canvas shows Opportunity as the root object and Account and User as related objects. The canvas also shows User as a related object to the Account object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dataset_builder_branch.png)
11. For each related object, select the fields from which you want to extract data.
12. To move the entire diagram, select a white space in the canvas and drag it.
    
    If needed, move the diagram to view a different section.
13. When you finish adding objects and fields, click **Next**.
    
    The transformations for the new dataset are added to the dataflow you selected.
    
    ![New dataset dialog lets you select an app for the dataset, with buttons to edit the dataflow or create the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_builder_end.png)
14. Select the app that will contain the dataset, if it’s not already selected.
15. To view or edit the dataflow, click **Edit Dataflow**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note To edit the dataflow, you must select the Shared App for the dataset.
16. To run the dataflow and create the dataset, click **Create Dataset**.

#### See Also

- [Run a Dataflow](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_dataflow.htm&release=264.0.0&type=5 "Like recipes, you can run dataflows manually or schedule them to run automatically at regular intervals to create your datasets and keep the data up to date. You can also stop a dataflow while it’s running.")