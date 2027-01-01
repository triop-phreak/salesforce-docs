---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7d27d224c2ccff80f1500d64322db044568cc97f536fb254ebdffcd59b5ca6
title: Create and Use Custom Scheduling Policies in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_custom_scheduling_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_custom_scheduling_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbed79de3e6e7649c187e8ff2fd600c5815740719755354cac7032b941f08232
description: You can use one or more custom scheduling policies in Salesforce Scheduler flows or API calls. For example, you can create two scheduling policies with different appointment start time intervals. Then, customize your flow to invoke one or the other scheduling policy depending on the work type that users select when scheduling an appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create and Use Custom Scheduling Policies in Salesforce Scheduler

You can use one or more custom scheduling policies in Salesforce Scheduler flows or API calls. For example, you can create two scheduling policies with different appointment start time intervals. Then, customize your flow to invoke one or the other scheduling policy depending on the work type that users select when scheduling an appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note If you don’t create and use a custom scheduling policy in your flows or API calls, the Default Appointment Scheduling Policy is used.

1. Create a custom scheduling policy.
    1. From Setup, in the Quick Find box, enter Scheduling Policies, and then select **Scheduling Policies**.
    2. Click **New**.
    3. Enter a name for your custom scheduling policy and then select the rules that you want to include.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note You must select an appointment start time interval and select either the Include Primary Service Territory Members or Include Secondary Service Territory Members option.
    4. Save your changes.
2. Associate the custom scheduling policy with a flow.
    
    The scheduling policy is used when identifying the available service resources and their time slots and when creating the appointment record.
    
    1. Edit your Salesforce Scheduler flow.
    2. In Flow Builder, on the Manager tab, edit the SchedulingPolicyName variable, and set its default value to the developer name of your custom scheduling policy.
    3. Save your changes.

#### See Also

- [_REST API Developer Guide_ : Get Appointment Candidates](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentcandidates.htm)
- [_REST API Developer Guide_ : Get Appointment Slots](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentslots.htm)
- [Scheduling Policy Rules in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies.htm&release=264.0.0&type=5 "Understand the scheduling policy rules that are available in Salesforce Scheduler.")