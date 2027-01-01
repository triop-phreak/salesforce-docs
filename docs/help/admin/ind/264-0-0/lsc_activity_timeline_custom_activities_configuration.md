---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b8bb36b0e83be14f2aa8792863d9bd6cf310ff4e45871e0e2445c11ee7f7d3c
title: Configure Custom Activities for Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_custom_activities_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_custom_activities_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac60f08eb5a402d08eeb2f871ab4b752355c9c8f323254ec729d5fc241e1b46
description: Show custom activities in the Activity Timeline by using a container object to link standard or custom object records to an account. To display these activities in the timeline, configure a container object, implement automation to link the records, and enable the custom activity in your Activity Timeline settings.
products:
  - Life Sciences
release: "264"
---
# Configure Custom Activities for Activity Timeline

Show custom activities in the Activity Timeline by using a container object to link standard or custom object records to an account. To display these activities in the timeline, configure a container object, implement automation to link the records, and enable the custom activity in your Activity Timeline settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Set Up the Custom Activity Container Object](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_custom_activities.htm&release=264.0.0&type=5)**  
    Create a container object to link custom activity records to their associated accounts and display them in the Activity Timeline. Use the Entity Type picklist field to define and represent the specific custom activity types you want to display for your users.
- **[Automate Custom Activity Record Creation](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_custom_activities_setup_apex.htm&release=264.0.0&type=5)**  
    Automate container record creation and maintenance to keep them in sync and visible on the activity timeline whenever users create, update, or delete custom activity records. While you can implement this automation for using Flow, Apex, or other supported automation tools, this topic provides instructions for implementing it by using Apex.
- **[Add Custom Activities to the Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_add_custom_activities.htm&release=264.0.0&type=5)**  
    Show custom activities in the Activity Timeline by adding the container object to the Activity Timeline settings.