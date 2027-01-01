---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9ca0da43e7623689e879b55412b4b38e7b5284b31ba762092c028d38caebc8
title: Timeline for Health Cloud Empower
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_component_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_component_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f1346c155c3a541978d3a44eef60b7b502c3b6783bc7035e4e5ec576936ee8c
description: The Timeline for Health Cloud Empower component enables patients who are logged in to the site to see their past, current, and future healthcare events.
products:
  - Health
release: "264"
---
# Timeline for Health Cloud Empower

The Timeline for Health Cloud Empower component enables patients who are logged in to the site to see their past, current, and future healthcare events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Health Cloud has two options for tracking timeline events: Timeline and Enhanced Timeline. We recommend that you use Enhanced Timeline to take advantage of advanced configuration capabilities and responsive layout. Additionally, based on the access granted, your users can also create and edit events in a timeline. To learn more, see [Enhanced Timeline](https://help.salesforce.com/s/articleView?id=ind.hc_timeline.htm&release=264.0.0&type=5 "The Enhanced Timeline component shows key events relating to a person or a resource in one place, so your users can see information from a single source of truth.").

Use the Timeline View Configurations tab to create filters that specify the precise fields that appear in the timeline from a particular record. Make sure to select Timeline for Health Cloud Empower in the Configuration Target field.

Health Cloud respects your sharing and field-level security settings for data that is displayed in the timeline component. Ensure that security settings for the Timeline View Configuration, Filter Column, Filter Condition, and Filter Criteria objects are configured appropriately for your users.

1. In your Experience Cloud site’s workspace, select **Builder**.
2. On the top-left corner of the page, click ![Components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lightning_site.png).
3. Under Custom Components, select and drag the **Timeline for Health Cloud Empower** component onto an editable area of the page.
4. In the property editor, configure properties for the component:
    
    Empty State Text
    
    Text instructing users to select a care plan to view timeline events. Default text is Select a care plan to view timeline events.
    
    Show past events
    
    Select to show past activity in the timeline.
    
    Show future events
    
    Select to show future activity in the timeline.
    
    Page Reload Size
    
    The number of events loaded initially for each category of tasks and when a user selects **Show More**. The default is 50 events.
    
    The filter element on the page is controlled by the types of events you define in the Timeline View Configurations tab.
    
    The Past, Today, and Future tabs of the Timeline can each show up to 500 events.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example Sample Timeline for Health Cloud Empower component:

![Timeline component in the Experience site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/timeline_component_community.png)

#### See Also

- [Care Plan Selector for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_selector.htm&release=264.0.0&type=5 "The Care Plan Selector for Health Cloud Empower component is a picklist that helps an Experience Cloud user select a specific person's care plan.")
- [Care Programs for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_programs.htm&release=264.0.0&type=5 "The Care Programs component displays the programs a user is enrolled in. If your organization has adopted the Program Management data model, you can use this to provide personalized information to users by various channels, such as an Experience Cloud site or a mobile health app.")
- [Care Team for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_team_list_properties.htm&release=264.0.0&type=5 "The Care Team for Health Cloud Empower component shows all the members of a patient's care team so they can work together in an Experience Cloud site.")
- [Care Plan Tasks for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_tasks.htm&release=264.0.0&type=5 "The Care Plan Tasks for Health Cloud Empower component helps Experience Cloud users see tasks associated with a care plan. Members can choose to see either their incomplete or complete tasks.")
- [Customize Fields in Health Cloud Empower Lightning Components](https://help.salesforce.com/s/articleView?id=ind.admin_care_team_component_field_set.htm&release=264.0.0&type=5 "Use field sets to customize the fields that appear for everyone represented in the care team in the Health Cloud Empower Lightning components.")
- [Developer Guide: Timeline for Health Cloud Empower Component](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/dev_timeline.htm)