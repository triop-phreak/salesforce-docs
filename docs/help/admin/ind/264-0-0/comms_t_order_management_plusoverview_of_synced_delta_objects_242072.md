---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c3987eeaf77818a03c935e28e211560312b2c445368a930adf909ad48642ac
title: "Order Management Plus: Overview of Synced Delta Objects"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_plusoverview_of_synced_delta_objects_242072.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plusoverview_of_synced_delta_objects_242072.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b33debd4adbfa3147f816e010c9bf7107542b86e750787d241ee0d41eb2e8f73
description: When a change is made in a synchronizable catalog entity, a job starts that collects all the changes (or "deltas") that have been made to those entities, then pushes those changes to Order Management Plus. Once all the changes are pushed, then Order Management Plus components re-synchronize the catalog cache.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Plus: Overview of Synced Delta Objects

When a change is made in a synchronizable catalog entity, a job starts that collects all the changes (or "deltas") that have been made to those entities, then pushes those changes to Order Management Plus. Once all the changes are pushed, then Order Management Plus components re-synchronize the catalog cache.

However, if the sync cannot be performed (for example, if Order Management Plus temporarily can't communicate with Salesforce), the Salesforce component of Order Management Plus waits for the problem to be resolved. That is, it waits for the OM+ Status job to mark the system as operational. For more information about the OM+ Status job, see [Configuring or Running the OM Plus Status Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_or_running_the_om_plus_status_job_242133.htm&release=264.0.0&type=5 "The OM Plus Status job checks that OM Plus components are running and properly connected to Salesforce. If the job finds that OM Plus is offline, then it sets the status appropriately and new orders are placed in a queue.")).

For steps on synching the delta objects, see [Order Management Plus: Syncing Delta Objects](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plussyncing_delta_objects_242089.htm&release=264.0.0&type=5 "When any change is made to synchronizable catalog entities, a Batch Catalog Sync job (Apex Batch Job) starts. This batch job collects all Sync Delta Objects available at the moment the job starts and pushes those deltas to Order Management Plus.")

## Allowing a user account to sync with OM Plus

By default, OM Plus does not sync user accounts, but you can change individual user accounts so that they are synced. You can also create a global setting to stop all user accounts from syncing, even if they were set individually to do so. For more information, see [Preventing New User Accounts from Blocking Order Submission](https://help.salesforce.com/s/articleView?id=ind.comms_t_preventing_new_user_accounts_from_blocking_order_submission_242363.htm&release=264.0.0&type=5 "You can avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.")

## Synchronizable catalog entities

The entities in the following table are synchronized when Delta Objects are synced.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Only the following attributes are synced from the User object: Time Zone, Global key, First name, Last name, and Username. Other User object attributes are not synced.

```
DRBundle__c
DRMapItem__c
InboundRESTInterface__c
Picklist__c
PicklistValue__c
AttributeCategory__c
Attribute__c
Product2
AttributeAssignment__c
ProductChildItem__c
DecompositionRelationship__c
ManualQueue__c
System__c
SystemInterface__c
ItemImplementation__c
OrchestrationPlanDefinition__c
OrchestrationScenario__c
OrchestrationItemDefinition__c
OrchestrationDependencyDefinition__c
IntegrationRetryPolicy__c
User
ThorOrchestrationQueue__c
OrchestrationQueueAssignmentRule__c
AssignmentRule__c
CalculationMatrix__c
CalculationMatrixVersion__c
CalculationMatrixRow__c
CalculationProcedure__c
CalculationProcedureVersion__c
CalculationProcedureStep__c
OperatingHours__c
OperatingHoursEntry__c
ErrorCodeNamespace__c
ErrorCode__c
UserCalendar__c
PriceList__c
Promotion__c
PricingVariable__c
PricingElement__c
PriceListEntry__c
ManualQueueMember__c
```

- **[Order Management Plus: Syncing Delta Objects](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plussyncing_delta_objects_242089.htm&release=264.0.0&type=5)**  
    When any change is made to synchronizable catalog entities, a Batch Catalog Sync job (Apex Batch Job) starts. This batch job collects all Sync Delta Objects available at the moment the job starts and pushes those deltas to Order Management Plus.