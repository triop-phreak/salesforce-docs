---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c679f4ebcb823b44ab4c94c01802128251fdc147338508f5fd5e4108e05227f
title: Validate the Timesheets and Labor Cost Optimization Setup in Salesforce UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_validate_timesheets_labor_cost_optimization_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_validate_timesheets_labor_cost_optimization_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce65215c1cbd7f92fad0a256579f5d348845bba2e58ba19cc70b1e83e6f5d6d
description: Log in as a Salesforce admin and confirm the permission assignments, Labor Cost Optimization settings, and Field Service mobile app configuration in Setup.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Validate the Timesheets and Labor Cost Optimization Setup in Salesforce UI

Log in as a Salesforce admin and confirm the permission assignments, Labor Cost Optimization settings, and Field Service mobile app configuration in Setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

Validate permission assignments

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Locate and select the user designated as the technician.
3. In the Permission Set Assignments related list, confirm that both **Labor Cost Optimization Resource** and **FieldServiceMobileStandardPermSet** are assigned.

Validate Labor Cost Optimization settings

1. From Setup, in the Quick Find box, enter Advanced Timesheets, and then select **Advanced Timesheets and Labor Cost Optimization settings** .
2. Confirm that the **Timesheets and Labor Cost Optimization** and **Enable AI and Agentforce for Timesheets** are turned off.
3. Confirm that optional toggles, such as **Mobile Crew Lead Time Management**, are turned off.
4. Under Set Up Automatic Time Rounding, verify that the **End Time Rounding Threshold (Minutes)** reflects the value you provided to the agent.

Validate Field Service mobile app configuration

1. From Setup, in the Quick Find box, enter Field Service Mobile, and then select **Field Service Mobile App Builder**.
2. Confirm that a configuration exists and its status is **Published**.
3. Confirm that the configuration is assigned to the **Standard User** profile.
4. Open the configuration to view the layout. Confirm that a tab-labeled **Timesheet** appears in the mobile navigation and contains the `timesheetLandingPage` Lightning web component.