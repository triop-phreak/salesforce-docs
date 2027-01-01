---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e58d8e48b810f9020a88eaa1f54916092e300faed3103a9cd3bdb080afc2095
title: Add an Order Application Usage Type Automatically in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_improve_usability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_improve_usability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be0bc89ffe9903dbdf5e203d29617ca32f4c08b5a4b27121429347070bfe0b98
description: Simplify order creation by using an Apex trigger to populate the Application Usage Type field . This field establishes the application context for the record. For all new orders, it creates an AppUsageAssignments record of type RevenueLifecycleManagement.
products:
  - Revenue Cloud
release: "264"
---
# Add an Order Application Usage Type Automatically in Revenue Cloud

Simplify order creation by using an Apex trigger to populate the Application Usage Type field . This field establishes the application context for the record. For all new orders, it creates an AppUsageAssignments record of type RevenueLifecycleManagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Apex Trigger Sample for Application Usage

Use this sample code snippet to populate the AppUsageType field with RevenueLifecycleManagement.

```java
trigger RlmOrderTriggerSample on Order(after insert) {
    List<AppUsageAssignment> assignments = new List <AppUsageAssignment>();
    for (Order ord: Trigger.New) {
        // Do further filtering as necessary
        AppUsageAssignment aua = new AppUsageAssignment(
            RecordId = ord.Id,
            AppUsageType = 'RevenueLifecycleManagement'
        );
        assignments.add(aua);
    }
    insert assignments;
}
```