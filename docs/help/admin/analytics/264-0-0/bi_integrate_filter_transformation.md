---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81c702e3641ea21506fb9c01df76764a4f326af4466cad0c9913960e3f7e5f01
title: filter Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_filter_transformation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a6a3a1736c443f4adecada93d305285ff1fb9cf5afe6640fd7103fe1cc7731
description: The filter transformation removes records from an existing dataset. You define a filter condition that specifies which records to retain in the dataset.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# filter Transformation

The filter transformation removes records from an existing dataset. You define a filter condition that specifies which records to retain in the dataset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note To filter rows in a Data Prep recipe, see [Filter Node: Filter Rows](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_filter_rows.htm&release=264.0.0&type=5 "In CRM Analytics, use a Filter node to remove rows that you don’t need in your target. For example, you can filter case records to focus on escalated cases only. Filter values are case-sensitive. Filter nodes next to a direct data input node speed up recipe runs by reducing the number of records pulled into the recipe."). To do it in a Data Prep Classic recipe, see [Add a Filter in a Recipe](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_filter.htm&release=264.0.0&type=5 "Filter data in a recipe to remove rows that you don’t need in your target dataset.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

Let’s look at an example. You want to create a dataset that contains only opportunities that were Closed Won. First, you extract all opportunities from the Opportunity object. Next, you filter the records so that you only include opportunities with a Closed Won stage name.

You create the following dataflow.

 
| Dataflow | Filter Node in Dataflow |
| --- | --- |
| ![Example dataflow in dataflow editor with Filter node highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_editor_filter_example.png) | ![Filter node dialog in dataflow editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_editor_filter_node.png) |
|   |   |

Here’s the dataflow JSON.

```
{    
   "Extract_Opportunities": {        
      "action": "sfdcDigest",        
      "parameters": {            
         "object": "Opportunity",
         "fields": [                
            { "name": "Id" },                
            { "name": "Name" },                
            { "name": "Amount" },                
            { "name": "StageName" },                
            { "name": "CloseDate" },                
            { "name": "AccountId" },
            { "name": "OwnerId" }            
         ]  
      }    
   },    
   "Filter_Opportunities": {        
      "action": "filter",        
      "parameters": {            
         "filter": "StageName:EQ:Closed Won",            
         "source": "Extract_Opportunities"        
      }    
   },    
   "Register_My_Won_Oppportunities_Dataset": {        
      "action": "sfdcRegister",        
      "parameters": {            
         "alias": "MyWonOpportunities",            
         "name": "MyWonOpportunities",            
         "source": "Filter_Opportunities"        
      }    
   }
}
```

For more complex filters, you can use SAQL in a filter node.

Depending on your need, you can filter Salesforce object records at different levels:

- Transformation level: To filter a stream of data loaded into a dataset, add a filter transformation to the dataflow. Use a filter transformation instead of an sfdcDigest transformation filter because complex filters in an sfdcDigest transformation impact global filters. To reduce the amount of data processing downstream, add the filter transformation as early as possible in the dataflow.
- Connection level: To prevent Salesforce records from being loaded into any dataset, add the filter on the connected object. You can add a filter in the [sync settings](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&release=264.0.0&type=5 "Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that you can use in recipes.") for the connected Salesforce object.

- **[filter Transformation Parameters](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_operation.htm&release=264.0.0&type=5)**  
    When you define a filter transformation, you set the action attribute to `filter Transformation` and specify the parameters.
- **[filter Expression Syntax](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_expressionsyntax.htm&release=264.0.0&type=5)**  
    You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression.