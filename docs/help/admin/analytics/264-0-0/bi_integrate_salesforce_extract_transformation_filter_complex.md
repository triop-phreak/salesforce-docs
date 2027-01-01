---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb545e69f85e9133995d7953cf13100eccf8359169cacee7c9b5a00293a24528
title: Advanced Filter in sfdcDigest Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_salesforce_extract_transformation_filter_complex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation_filter_complex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bda5c101eef96e1f2c01e808ebd6c806dda354c0aa68a9bec93b12b1bc40552b
description: You define an advanced filter using a Salesforce Object Query Language (SOQL) WHERE clause expression. Use an advanced filter only if you are familiar with SOQL.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Advanced Filter in sfdcDigest Transformation

You define an advanced filter using a Salesforce Object Query Language (SOQL) WHERE clause expression. Use an advanced filter only if you are familiar with SOQL.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note When you add an sfdcDigest node filter with Data Sync enabled, that filter is added automatically to the SFDC\_LOCAL connection for that object. If you delete a filter from an sfdcDigest node, the SFDC\_LOCAL connection filter isn’t changed. Manually update the SFDC\_LOCAL connection filter.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

Let’s look at an example of an advanced filter. You want to extract only opportunity records that are owned by a specific user and that have either high value or a high probability of closing. You create this dataflow in the dataflow editor and add a filter in the Complex Filter Conditions field of the sfdcDigest node.

![Screenshot of dataflow editor with sfdcDigest node and register node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_editor_complex_filter_example.png)

To add an advanced filter in the dataflow JSON, add a `complexFilterConditions` parameter in the sfdcDigest node.

```
{    
   "Extract_Filtered_Opportunities": {        
      "action": "sfdcDigest",        
      "parameters": {            
         "object": "Opportunity",
         "fields": [                
            { "name": "Id" },                
            { "name": "Name" }, 
            { "name": "AccountId" },
            { "name": "Amount" },                
            { "name": "StageName" },                
            { "name": "CloseDate" },                
            { "name": "Probability" },                
            { "name": "OwnerId" }           
         ],
         "complexFilterConditions": "OwnerId = '005460000022HhMAAU' AND (Amount > 100000 OR Probability > 75)"
        }    
   },    
   "Register_Opportunities_Dataset": {        
      "action": "sfdcRegister",        
      "parameters": {            
         "alias": "FilteredOpportunities",            
         "name": "FilteredOpportunities",            
         "source": "Extract_Filtered_Opportunities"        
      }    
   }
}
```

Consider the following requirements for advanced filters.

- Always enclose OR conditions in parentheses in advanced filters, even if there are no other conditions. For example, to extract only closed won or closed lost opportunities, use this advanced filter: (StageName = 'Closed Won' OR StageName = 'Closed Lost'). Excluding parentheses causes the dataflow to fail.
- If incremental sync is enabled on the Salesforce object, you can’t use subqueries in an advanced filter.