---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa5d03bf3652979e8101b6e7b296dac2f61eab8837aad08a156a98d1719a6ee6
title: Configure the Scheduled Application Approval Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configure_the_scheduled_application_approval_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_scheduled_application_approval_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d52ea49a934ad2beb8b45147fab7e7ea3768afad34044395e82c7b036d750568
description: Use the Scheduled Application Approval flow template to automatically trigger the application approval process at a certain time every day for all submitted applications in your org.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Scheduled Application Approval Flow

Use the Scheduled Application Approval flow template to automatically trigger the application approval process at a certain time every day for all submitted applications in your org.

See the Trailhead module [Flow Builder Basics](https://trailhead.salesforce.com/content/learn/modules/flow-basics?trail_id=automate_business_processes).

1. From Setup, in the Quick Find box, enter Flows, and then click **Flows**.
2. In the list of flows, click **Scheduled Application Approval**.
    
    The selected flow opens in Flow Builder.
3. Edit the time and frequency of the schedule-triggered flow.
    1. Click the **Start** element.
    2. Click **Edit** for Flow Starts and Frequency.
    3. Select the start date, start time, and frequency, and then save your changes.
        
        You can schedule the flow to be triggered once, daily, or weekly.
4. Set the filters on the applications that you want the schedule-triggered flow to pick up.
    1. Click the **Start** element.
    2. Click **Edit** for Object and Conditions, and then save your changes.
        
        The schedule-triggered flow template picks up only the Individual Application objects that have the status field set to Submitted, and the category field set to Program.
5. Exclude the applications that are modified in the previous minute.
    1. Click the **Decision** element.
    2. Click **Edit Element**.
        
        The decision element sorts all applications modified in the previous minute to "Yes". Only the applications that were modified more than one minute before the scheduled trigger are picked up in the approval process.

The Launch Application Approval element launches a child flow Trigger Application Approval for submitted applications. To learn more about running a flow within a flow, see the Trailhead module, [Flow Builder Logic](https://trailhead.salesforce.com/content/learn/modules/flow-build-logic?trail_id=build-flows-with-flow-builder).