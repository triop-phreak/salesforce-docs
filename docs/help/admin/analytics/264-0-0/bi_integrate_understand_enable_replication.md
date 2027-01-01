---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af5503b8c5145fb6f2968bcb657473884f7a852b25ac3172a26993e774e46731
title: Understand What Happens When You Enable Data Sync and Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_understand_enable_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_understand_enable_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48c6e8312d7318e8a518287772e08a73c4d5d39ec4e41383b71b8f30083f5a83
description: Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release. If you turned on CRM Analytics before the Winter ’20 release, you can manually enable Data Sync. When you enable the Data Sync and CRM Analytics Connections setting, CRM Analytics looks at the sfdcDigest nodes in your existing scheduled dataflows to see which Salesforce objects and fields you’re currently extracting. Using this information, CRM Analytics enables sync for each object to extract the data separately. Understanding exactly what happens when you enable Data Sync helps you identify other actions to consider to ensure that your sync runs successfully.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Understand What Happens When You Enable Data Sync and Connections

Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release. If you turned on CRM Analytics before the Winter ’20 release, you can manually enable Data Sync. When you enable the Data Sync and CRM Analytics Connections setting, CRM Analytics looks at the sfdcDigest nodes in your existing scheduled dataflows to see which Salesforce objects and fields you’re currently extracting. Using this information, CRM Analytics enables sync for each object to extract the data separately. Understanding exactly what happens when you enable Data Sync helps you identify other actions to consider to ensure that your sync runs successfully.

Here’s what happens, and the action we recommend that you take.

## Your Existing Dataflows Are Validated

Because data sync is based on your existing dataflows, CRM Analytics validates your scheduled dataflows to ensure that they are error free. Although dataflows with errors are not considered for data sync, CRM Analytics alerts you to any errors in sfdcDigest nodes when you enable data sync.

We recomment that before you enable Data Sync, review your scheduled dataflows for errors. In particular, look for incorrect object or field names in sfdcDigest nodes. If you see errors displayed when you enable Data Sync, fix them in your dataflows before you continue. When you fix errors in a dataflow, CRM Analytics considers it for a sync when you save the dataflow or upload the definition file.

CRM Analytics doesn’t consider unscheduled dataflows when you enable Data Sync. Make sure that any dataflow that you want to be considered is scheduled. See [Schedule a Dataflow to Run Automatically](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_reschedule.htm&release=264.0.0&type=5 "You can schedule a dataflow to run after an event, such as when a sync job completes. Or you can schedule it to run hourly, weekly, monthly, or on specific days of the week or dates.").

## All Fields in Multiple sfdcDigest Nodes for an Object Are Included in Data Sync

If your dataflows have multiple sfdcDigest nodes for the same object, each with a different set of fields, a superset of all these fields is included in data sync. In addition, if the same field has different attributes, such as `type` or `isMultivalue`, the attributes from the most recently created dataflow are used for data sync. Consider the following example dataflows, each containing an sfdcDigest node for the Opportunity object:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47446e75">Dataflow A (Created 08/01/2016)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47446e78">Dataflow B (Created 08/15/2016)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dataflow A (Created 08/01/2016)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47446e75 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{    
   "Extract_OpportunitiesA": {        
      "action": "sfdcDigest",        
      "parameters": {            
         "object": "Opportunity",
         "fields": [                
            { "name": "Id"},
            { "name": "Name" },
            { "name": "StageName" },
            <strong>{ "name": "CloseDate", "fiscalMonthOffset": 9 }</strong>,
            <strong>{ "name": "AccountId" }</strong>,
            <strong>{ "name": "OwnerId" }</strong>         
         ]  
      }    
   }</code></pre>
            </td>

            <td data-label="Dataflow B (Created 08/15/2016)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47446e78 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{    
   "Extract_OpportunitiesA": {        
      "action": "sfdcDigest",        
      "parameters": {            
         "object": "Opportunity",
         "fields": [                
            { "name": "Id"},
            { "name": "Name" },
            { "name": "StageName" },
            <strong>{ "name": "CloseDate", "fiscalMonthOffset": 3 }</strong>
         ]  
      }    
   }</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

In the resulting data sync settings for this object, the Id, Name, StageName, CloseDate, AccountId, and OwnerId are included. The `fiscalMonthOffset` attribute for CloseDate is set to `3` from the most recently created dataflow.

We recommend that you review the fields in the sfdcDigest nodes of your dataflows. If the resulting data sync settings include fields that you don’t require, you can disable them in the settings for that object. If you have field attribute conflicts, ensure that the attributes you want to use for data sync are in the most recently created dataflow.

## Advanced Filters on sfdcDigest Nodes Are Included in Data Sync

If an sfdcDigest node includes a `complexFilterConditions` parameter to apply an advanced filter, CRM Analytics adds this filter to the data sync settings for that object. When there are multiple sfdcDigest nodes with complex filters for the same object, only the filter from the most recently created or updated dataflow is added to the data sync settings. CRM Analytics ignores structured filters applied through `filterConditions` parameters.

We recommend that after you enable Data Sync, review each object’s data sync settings to verify that filters have been applied correctly. To use multiple filters for an object, we recommend that you remove any filter from data sync settings, and add the filters to the corresponding dataflow using the filter transformation (see [filter Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation.htm&release=264.0.0&type=5 "The filter transformation removes records from an existing dataset. You define a filter condition that specifies which records to retain in the dataset.")).

#### See Also

- [Configure the Dataflow Through the Definition File](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_workflow_configure.htm&release=264.0.0&type=5 "You can configure the dataflow by adding transformations directly to the dataflow definition file.")
- [sfdcDigest Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation.htm&release=264.0.0&type=5 "phThe sfdcDigest transformation generates a dataset based on data that it extracts from a Salesforce object. You specify the Salesforce object and fields from which to extract data. You can choose to exclude particular fields that contain sensitive information or that aren’t relevant for analysis.")
- [Filtering Records Extracted from a Salesforce Object](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation_filters.htm&release=264.0.0&type=5 "Add a filter to the sfdcDigest Transformation transformation to extract a subset of all records from a Salesforce object. You can filter records to reduce the number of extracted and processed records, exclude records that contain irrelevant or sensitive data, and increase dataflow performance.")