---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f69d3a58a029f860419ca5993869edcc92082822fa309bcf0fa973e2c76e7fc8
title: Set Up SLA Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_milestones_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_milestones_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a13f12d39b26ef44f612e5305b6dd910fc676fb0ac4ef1ecc94fcf424c6f8319
description: SLA Milestones represent required steps in your support management process, like first response times. Set up and customize milestones in your org so they can be added to SLA policies and applied to support records like cases and work orders.
products:
  - Service Cloud
release: "264"
---
# Set Up SLA Milestones

SLA Milestones represent required steps in your support management process, like first response times. Set up and customize milestones in your org so they can be added to SLA policies and applied to support records like cases and work orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before setting up milestones, make sure that you understand where milestones can appear. See [Where Can I View Milestones?](https://help.salesforce.com/articleView?id=entitlements_milestones_app_visibility.htm&language=en_US)

- **[Customize Milestone Page Layouts](https://help.salesforce.com/s/articleView?id=service.sla_milestone_layouts.htm&release=264.0.0&type=5)**  
    Customize your page layouts for milestones to help support reps and supervisors track support progress.
- **[Enable Milestone Feed Items](https://help.salesforce.com/s/articleView?id=service.sla_milestones_feed_item.htm&release=264.0.0&type=5)**  
    Help support reps monitor support activity by enabling milestone feed items. This option posts a notification to the feed and the record owner’s profile page when a milestone is completed or violated.
- **[Set Up the Milestone Tracker](https://help.salesforce.com/s/articleView?id=service.sla_milestone_tracker.htm&release=264.0.0&type=5)**  
    The milestone tracker gives support reps a complete view of upcoming and completed milestones, and displays countdowns for active and overdue milestones. Add it to the case feed, work order feed, a custom page, or the Service Console.
- **[Limit User Updates to Milestones](https://help.salesforce.com/s/articleView?id=service.sla_milestones_updates.htm&release=264.0.0&type=5)**  
    Add validation rules to milestones to prevent users from updating milestones unless certain criteria are met.
- **[Create a Milestone Type](https://help.salesforce.com/s/articleView?id=service.sla_setting_milestones.htm&release=264.0.0&type=5)**  
    You create milestone types in your org and then add them to an SLA policy to enforce different service levels on support records, like cases and work orders.
- **[Create a Milestone](https://help.salesforce.com/s/articleView?id=service.sla_create_a_milestone.htm&release=264.0.0&type=5)**  
    Milestones represent required steps in your support process, such as case resolution time and first response time. You create master milestones in your org and then add them to SLA policies to enforce different service levels on support records, like cases and work orders.
- **[Auto-Complete Case Milestones Using an Apex Trigger](https://help.salesforce.com/s/articleView?id=service.sla_milestones_trigger.htm&release=264.0.0&type=5)**  
    Create an Apex trigger that automatically marks milestones Completed on cases that match unique criteria. In your trigger, define which events and related case criteria must be satisfied for a milestone to be marked Completed. You can implement a similar trigger to auto-complete work order milestones.