---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eb42b613911d04ddc19135f91eb993b7790efaed0bdd9b8175f81de73bbca09
title: Work with Entitlement Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_process_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_process_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b389520e0e2feba420e7ae5ed30b72b80cda9edc5ff4bceb8d8fa4c476259fe5
description: Entitlement processes help you provide a consistent level of support to your customers. Learn how entitlement processes work and how to update them.
products:
  - Service Cloud
release: "264"
---
# Work with Entitlement Processes

Entitlement processes help you provide a consistent level of support to your customers. Learn how entitlement processes work and how to update them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can create up to 1,000 entitlement processes total, with up to 10 milestones per process. If your org was created before Summer ’13, its maximum entitlement processes can be lower. Contact Salesforce to increase it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you’re using entitlement processes, manage customers’ work orders and cases on separate entitlements. This is because an entitlement process only runs on records that match its type. For example, when a Case entitlement process is applied to an entitlement, the process only runs on cases associated with the entitlement. If a work order is also associated with the entitlement, the process won’t run on the work order.

To view or cancel active entitlement processes, from Setup, enter Entitlement Processes in the Quick Find box, then select **Entitlement Processes**. You can also use the entitlement process queue to view or cancel active entitlement process actions. (Entitlement process monitoring isn’t available in Professional Edition orgs.)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Entitlement process versioning lets you update existing entitlement processes, even if they’re assigned to active entitlements and cases. This can be useful if the business rules behind your entitlement processes change, for example, or if you need to create multiple versions of the same entitlement process that have only minor differences.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important All users, even those without the “View Setup and Configuration” user permission, can view entitlement processes via the API.

- **[How a Record Moves Through an Entitlement Process](https://help.salesforce.com/s/articleView?id=service.entitlements_process_cases.htm&release=264.0.0&type=5)**  
    When an entitlement process is applied to an entitlement, the entitlement process runs on all support records linked to the entitlement. Learn how support records like cases and work orders move through an entitlement process.
- **[How Business Hours Work in Entitlement Management](https://help.salesforce.com/s/articleView?id=service.entitlements_business_hours.htm&release=264.0.0&type=5)**  
    When a support record is linked to an entitlement, the record, its milestones, its entitlement process, and the entitlement itself can each use different business hours. Learn how Salesforce approaches business hours in these situations.
- **[Updating an Entitlement Process](https://help.salesforce.com/s/articleView?id=service.entitlements_versioning_overview.htm&release=264.0.0&type=5)**  
    Entitlement versioning lets you create multiple versions of an entitlement process, even if it’s assigned to active entitlements and support records.
- **[Create a New Version of an Entitlement Process](https://help.salesforce.com/s/articleView?id=service.entitlements_process_creating_new_versions.htm&release=264.0.0&type=5)**  
    Entitlement versioning lets you create multiple versions of an entitlement process, even if it’s assigned to active entitlements and support records. You can use multiple versions of an entitlement process at the same time in your Salesforce org.
- **[Use a New Version of an Entitlement Process](https://help.salesforce.com/s/articleView?id=service.entitlements_process_using_new_versions.htm&release=264.0.0&type=5)**  
    After you create a version of an entitlement process, you can choose to apply it to all entitlements assigned to the previous version, or only to new entitlements. When you apply an entitlement process to an entitlement, it also applies the process to that entitlement’s active support records.

#### See Also

- [Set Up Entitlement Processes](https://help.salesforce.com/s/articleView?id=service.entitlements_process_setting_up.htm&release=264.0.0&type=5 "Entitlement processes are timelines that include all of the steps (milestones) that your support team must complete to resolve cases or work orders. Set up an entitlement process to apply to entitlements in your Salesforce org.")