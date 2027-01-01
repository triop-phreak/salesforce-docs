---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96992223c4346fa2a704515a48311b5ea9df407a540d7c818d93b2ad49ca14dd
title: Care Plan Selector for Health Cloud Empower
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_component_care_plan_selector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_selector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ccb7f2f4ceed38d0177f181ad1a4aaa658c55db85d79e874059f4552c8e43c6
description: The Care Plan Selector for Health Cloud Empower component is a picklist that helps an Experience Cloud user select a specific person's care plan.
products:
  - Health
release: "264"
---
# Care Plan Selector for Health Cloud Empower

The Care Plan Selector for Health Cloud Empower component is a picklist that helps an Experience Cloud user select a specific person's care plan.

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

A user must be part of the care team to view its associated care plan in the picklist. If the user doesn’t belong to any care teams, then the picklist doesn’t appear at all. If the logged-in user belongs to only one care team, the associated care plan is selected automatically. When a user is a member of multiple care teams, every care plan they belong to appears in the picklist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note When someone is assigned to the care team using their contact record instead of their user record, that care plan doesn’t appear in the picklist.

The label for the Phone field of the contact record doesn’t appear in the Experience Cloud site for the care team list or the care plan selector. Instead, the label appears as Business Phone. However, the value for the field comes from the Phone field and not the Business Phone field.

1. In your Experience Cloud site’s workspace, select **Builder**.
2. On the top-left corner of the page, click ![Components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lightning_site.png).
3. Under Custom Components, select and drag the **Care Plan Selector for Health Cloud Empower** component onto an editable area of the page.
4. In the property editor, configure properties for the component:
    
    Placeholder Text for Picklist
    
    Enter the text that displays in the picklist before anything is selected. The default text is Select a name and care plan.... Placeholder text can’t be translated using the Translation Workbench.
    
    Show birthdate
    
    Select to add the person's birthdate to the picklist in addition to their name and their care plan name.
    
    Show all care plans
    
    Select to enable a person to see all the care plans they belong to. This option is only available if you’ve enabled multiple care plans in your org. If the person only has one care plan, this option doesn’t appear in the picklist.
    
    Include birth year
    
    Select to show the patient or member's year of birth in the picklist.
    
    Show birth month as text
    
    Select to display the person's birth month as Jan or Feb instead of 01 or 02.

#### See Also

- [Care Programs for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_programs.htm&release=264.0.0&type=5 "The Care Programs component displays the programs a user is enrolled in. If your organization has adopted the Program Management data model, you can use this to provide personalized information to users by various channels, such as an Experience Cloud site or a mobile health app.")
- [Care Team for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_team_list_properties.htm&release=264.0.0&type=5 "The Care Team for Health Cloud Empower component shows all the members of a patient's care team so they can work together in an Experience Cloud site.")
- [Care Plan Tasks for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_tasks.htm&release=264.0.0&type=5 "The Care Plan Tasks for Health Cloud Empower component helps Experience Cloud users see tasks associated with a care plan. Members can choose to see either their incomplete or complete tasks.")
- [Timeline for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_timeline.htm&release=264.0.0&type=5 "The Timeline for Health Cloud Empower component enables patients who are logged in to the site to see their past, current, and future healthcare events.")
- [Customize Fields in Health Cloud Empower Lightning Components](https://help.salesforce.com/s/articleView?id=ind.admin_care_team_component_field_set.htm&release=264.0.0&type=5 "Use field sets to customize the fields that appear for everyone represented in the care team in the Health Cloud Empower Lightning components.")
- [Developer Guide: Care Plan Selector for Health Cloud Empower Component](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/dev_care_plan_selector.htm)