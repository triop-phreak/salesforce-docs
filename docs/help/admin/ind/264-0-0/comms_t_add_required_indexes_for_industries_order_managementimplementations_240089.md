---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3c95dcb9533eea9f1203311359f82820407043372844a18e1f9f8ac5abd4d37
title: Add Required Indexes for Industries Order Management Implementations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_required_indexes_for_industries_order_managementimplementations_240089.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_required_indexes_for_industries_order_managementimplementations_240089.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0af6142682531d774037f35d81152abf8b02dbdd3bd8396719bc4909a7b8815c
description: If your organization has, or expects to have, more than 200K records of an object in the Required Indexes table, you should add the required indexes to support them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Required Indexes for Industries Order Management Implementations

If your organization has, or expects to have, more than 200K records of an object in the **Required Indexes** table, you should add the required indexes to support them.

To see the indexes that are required for supporting CPQ objects, visit this page: [Required Indexes for Vlocity CPQ Implementations](https://help.salesforce.com/s/articleview?id=ind.comms_required_indexes_for_vlocity_cpq_implementations.htm)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

To have a custom index added to an org, open a case with Salesforce technical support and provide the exact SOQL queries with bind variables needed to create and test the index.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Indexes">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54987e50">
              <p style="margin-bottom:0;">Order Management Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54987e55">
              <p style="margin-bottom:0;">Required Indexes</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Order Management Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d54987e50 ">
              <p style="margin-bottom:0;">Orchestration Items</p>
            </td>
            <td data-label="Required Indexes" class="slds-cell-wrap" style="vertical-align:top;" headers="d54987e55 ">
              <p style="margin-bottom:0;"> <code>vlocity_cmt__OrchestrationItem__c.vlocity_cmt__State__c</code>
              </p>
            </td>
          </tr>
        </tbody>
      </table>

## Sample SOQL Queries Requiring Custom Indexes

The following sample SOQL queries require custom indexes. You might need to update the ID values in the WHERE clauses so that they refer to an actual record in your Salesforce org.

## Orchestration Item Queries

`vlocity_cmt__OrchestrationItem__c.vlocity_cmt__State__c`

```
SELECT vlocity_cmt__OrchestrationQueueId__c queueId, COUNT(Id) cnt 
FROM vlocity_cmt__OrchestrationItem__c 
WHERE vlocity_cmt__State__c IN ('Ready', 'Failed') 
AND vlocity_cmt__OrchestrationItemType__c IN ('Callout', 'AutoTask') 
AND vlocity_cmt__OrchestrationQueueId__c in ('a334J000001MQppQAG') 
GROUP BY vlocity_cmt__OrchestrationQueueId__c
```