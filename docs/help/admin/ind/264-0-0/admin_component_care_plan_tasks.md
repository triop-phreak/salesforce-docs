---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0024cb240f4673a6ee104385c08f0aa4a6b18cbe31ac49766ced51e810757d12
title: Care Plan Tasks for Health Cloud Empower
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_component_care_plan_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9b390684a0f1f1f326004a7c0004a65f01ffd46157f4a3d6efe7b8c49163bbe
description: The Care Plan Tasks for Health Cloud Empower component helps Experience Cloud users see tasks associated with a care plan. Members can choose to see either their incomplete or complete tasks.
products:
  - Health
release: "264"
---
# Care Plan Tasks for Health Cloud Empower

The Care Plan Tasks for Health Cloud Empower component helps Experience Cloud users see tasks associated with a care plan. Members can choose to see either their incomplete or complete tasks.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Assign the Aura-Enabled Apex Class Access for Health Cloud permission set to users who need to access the Care Plan Tasks for Health Cloud Empower component.

1. In your Experience Cloud site’s workspace, select **Builder**.
2. On the top-left corner of the page, click ![Components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lightning_site.png).
3. Under Custom Components, select and drag the **Care Plan Tasks for Health Cloud Empower** component onto an editable area of the page.
4. In the property editor, configure properties for the component:
    
    Field Set Name
    
    Enter the name of the field set that contains the fields you want to display for tasks. The default is HcCarePlanTaskFields. Since this field set is part of the Health Cloud managed package, you have limited editing options. You can change the order of fields in the field set or remove fields. To add fields, you must create a different field set and use it in place of the delivered field set.
    
    Show labels
    
    Select to show labels for the fields that appear in the task list.
    
    Show all tasks
    
    This setting is currently unavailable. Enabling it doesn't do anything.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example Sample Care Plan Tasks for Health Cloud Empower component:

![Care Plan Tasks component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/admin_care_plan_tasks_component_example.png)

#### See Also

- [Care Plan Selector for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_selector.htm&release=264.0.0&type=5 "The Care Plan Selector for Health Cloud Empower component is a picklist that helps an Experience Cloud user select a specific person's care plan.")
- [Care Programs for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_programs.htm&release=264.0.0&type=5 "The Care Programs component displays the programs a user is enrolled in. If your organization has adopted the Program Management data model, you can use this to provide personalized information to users by various channels, such as an Experience Cloud site or a mobile health app.")
- [Care Team for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_team_list_properties.htm&release=264.0.0&type=5 "The Care Team for Health Cloud Empower component shows all the members of a patient's care team so they can work together in an Experience Cloud site.")
- [Timeline for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_timeline.htm&release=264.0.0&type=5 "The Timeline for Health Cloud Empower component enables patients who are logged in to the site to see their past, current, and future healthcare events.")
- [Customize Fields in Health Cloud Empower Lightning Components](https://help.salesforce.com/s/articleView?id=ind.admin_care_team_component_field_set.htm&release=264.0.0&type=5 "Use field sets to customize the fields that appear for everyone represented in the care team in the Health Cloud Empower Lightning components.")
- [Developer Guide: Care Plan Tasks for Health Cloud Empower Component](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/dev_care_tasks.htm)