---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8edcd2efad884d92c7bf522f2abc9b3ae501f8164846436c92a5c778978fa7f2
title: Care Team for Health Cloud Empower
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_component_care_team_list_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_component_care_team_list_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c49402924d21ff1ce01813ca2bd0cbcd88885fb4675a21447a9fbdb20f17bbdc
description: The Care Team for Health Cloud Empower component shows all the members of a patient's care team so they can work together in an Experience Cloud site.
products:
  - Health
release: "264"
---
# Care Team for Health Cloud Empower

The Care Team for Health Cloud Empower component shows all the members of a patient's care team so they can work together in an Experience Cloud site.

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

Important

Legal Disclaimer for Care Team for Health Cloud Component

Admins can configure the Care Team for Health Cloud Empower component to display patient contact information to users of Health Cloud and Salesforce sites. Ensure that only authorized users have access to this contact information and that all communications with patients are conducted in compliance with HIPAA regulations.

Only the members of a patient’s care team can see the Care Team for Health Cloud Empower component for that patient.

If a patient has multiple care plans, the members of all the associated care teams appear in the component. (Use the Care Plan Selector for Health Cloud Empower to display the patient's care plans.)

Each member’s name, role, and photo is shown by default. Use field sets from the User and Contact objects to add other information to the list or to change the order in which the fields appear. You can also include the care plan owner as a member of the care team and customize the label that describes their role.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The label for the Phone field of the patient’s contact record doesn’t appear in the Experience Cloud site for the care team list or the care plan selector. Instead, the label appears as Business Phone. However, the value for the field comes from the Phone field and not the Business Phone field.

1. In your Experience Cloud site’s workspace, select **Builder**.
2. On the top-left corner of the page, click ![Components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lightning_site.png).
3. Under Custom Components, select and drag the **Care Team for Health Cloud Empower** component onto an editable area of the page.
4. In the property editor, configure the component’s properties.
    
    Patient Field Set Name
    
    Enter the name of the field set that contains the fields that you want to display for the patient. The default is HcPatientInfoFields. Since this field set is part of the Health Cloud managed package, you can’t edit it. If you want to display different information, add a different field set and enter its name in this field instead.
    
    Team Member Field Set Name
    
    Enter the name of the field set that contains the fields that you want to display for the team members. The default is HcTeamMemberInfoFields. Since this field set is part of the Health Cloud managed package, you can’t edit it. If you want to display different information, add a different field set and enter its name in this field instead.
    
    Show labels
    
    Select to show the field’s label.
    
    Include owner in list
    
    Shows the care plan owner in the list of care team members when that person is an internal user.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Queues aren’t supported as care plan owners in Health Cloud.
    
    Care Plan Owner Role Name
    
    Enter the label text for the name of the care plan owner role. For example, if a nurse practitioner creates and owns the care plan, you can show Nurse Practitioner as the role instead of the default.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example Sample Care Team List component:

![Example of Care Team List component in the Experience site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/admin_care_team_list_component.png)

#### See Also

- [Care Plan Selector for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_selector.htm&release=264.0.0&type=5 "The Care Plan Selector for Health Cloud Empower component is a picklist that helps an Experience Cloud user select a specific person's care plan.")
- [Care Programs for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_programs.htm&release=264.0.0&type=5 "The Care Programs component displays the programs a user is enrolled in. If your organization has adopted the Program Management data model, you can use this to provide personalized information to users by various channels, such as an Experience Cloud site or a mobile health app.")
- [Care Plan Tasks for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_tasks.htm&release=264.0.0&type=5 "The Care Plan Tasks for Health Cloud Empower component helps Experience Cloud users see tasks associated with a care plan. Members can choose to see either their incomplete or complete tasks.")
- [Timeline for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_timeline.htm&release=264.0.0&type=5 "The Timeline for Health Cloud Empower component enables patients who are logged in to the site to see their past, current, and future healthcare events.")
- [Customize Fields in Health Cloud Empower Lightning Components](https://help.salesforce.com/s/articleView?id=ind.admin_care_team_component_field_set.htm&release=264.0.0&type=5 "Use field sets to customize the fields that appear for everyone represented in the care team in the Health Cloud Empower Lightning components.")
- [Developer Guide: Care Team for Health Cloud Empower Component](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/dev_care_team.htm)