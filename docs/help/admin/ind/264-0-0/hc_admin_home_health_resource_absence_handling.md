---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44bcc7971e6e9bf5be1a2098385f529bc259ff581e6981ead157c27441d25fc8
title: Handle Field Resource Absences in Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_resource_absence_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_absence_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd4aef1423eaebe155dec1abe2c72c61fb66736b3525fa443f99566fa2e817ad
description: Home Health gives you a record-triggered flow that updates scheduling conflicts when field resources assigned to visits take time off. The flow updates the visits affected by a resource’s absence with a new status, and then removes their resource assignments.
products:
  - Health
release: "264"
---
# Handle Field Resource Absences in Home Health

Home Health gives you a record-triggered flow that updates scheduling conflicts when field resources assigned to visits take time off. The flow updates the visits affected by a resource’s absence with a new status, and then removes their resource assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

The flow is triggered every time a new service resource absence record is created to represent a resource’s time off.

To set up this absence handling, you must first configure the service appointment lifecycle in Field Service Settings, and then clone and activate the Update Visits for Resource Absence flow.

- **[Configure Status Values for Resource Absence Handling in Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_absence_status.htm&release=264.0.0&type=5)**  
    To configure the updated status of visits affected by field resource absences, you must update a few Field Service Settings in the Field Service Admin app. Then, you define the status transition flows in Field Service.
- **[Clone and Activate the Resource Absence Flow for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_absence_flow_config.htm&release=264.0.0&type=5)**  
    To finish setting up resource absence handling, you must clone the Update Visits for Resource Absence flow, configure its invocable action, and activate the flow.