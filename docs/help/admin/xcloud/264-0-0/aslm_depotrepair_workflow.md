---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d38c5e5e2b86bc79f3180e43742817358747821a8f7b0312faf599219f07cb04
title: Depot Repair Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_depotrepair_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0d3db6131be085048b41147bbab89d2e950d0a63d295700097281b7ebd63d1c
description: Salesforce admins set up the org, assign the required user permissions, and configure settings to enable Depot Repair. Service managers create and manage depot repair work orders for returned items.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Depot Repair Workflow

Salesforce admins set up the org, assign the required user permissions, and configure settings to enable Depot Repair. Service managers create and manage depot repair work orders for returned items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

## Salesforce Admin

Admins prepare the Salesforce org, assign necessary permissions, and set up the Depot Repair process and features.

- Assign the required user permissions to users. See [Depot Repair Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_permission_sets.htm&release=264.0.0&type=5 "Salesforce admins and depot managers require permissions to create and manage depot repair work order requests.")
- Set up the depot repair process. See [Depot Repair Setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_set_up.htm&release=264.0.0&type=5 "Set up and configure the Depot Repair feature to create depot repair work orders directly from return order line items. Assign the necessary permissions to users who create these work order requests.")

## Service Manager

When a customer reports an issue with an asset, the service team reviews the case and creates a field service work order if an on-site inspection is required. The field technician assesses the asset on-site and, if it cannot be repaired there, confirms that it needs to be returned. Based on this assessment, the Service Manager initiates the return and replacement process with a replacement product request and a return order.

After reviewing the return order line items, the service manager determines which items require repair. The depot repair process begins when the service manager creates a depot repair work order to manage the repair of the returned asset at the internal depot. To streamline operations, up to 10 line items can be grouped into a single work order.

While creating the work order, the service manager can define the work type, set the priority, and assign it to a specific technician or service queue.

If [Stage Management is enabled](https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&type=5&language=en_US), the stage overview component is visible to service managers, providing a comprehensive view of the repair process stages and associated tasks. These stages can be configured and linked to either the work order or its line items, with role-based access controls ensuring that only authorized users can perform tasks such as inspection, repair, or testing. See [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note If the Dynamic Assessment feature is enabled, dynamic questionnaires can be used during the inspection stage to capture key details such as the physical condition of the returned part, fault codes, and overall asset status.