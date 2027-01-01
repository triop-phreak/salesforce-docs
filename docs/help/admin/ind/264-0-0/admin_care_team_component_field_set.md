---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ddbe8ddde90ea4cea2103bb1b0bae4a01a4f3bbb857008eb23bd814013e9f6
title: Customize Fields in Health Cloud Empower Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_team_component_field_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_team_component_field_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c482db6e3761d35bffc1c2f591b991d7db3ab64f2090d7ec077ace679aef76c
description: Use field sets to customize the fields that appear for everyone represented in the care team in the Health Cloud Empower Lightning components.
products:
  - Health
release: "264"
---
# Customize Fields in Health Cloud Empower Lightning Components

Use field sets to customize the fields that appear for everyone represented in the care team in the Health Cloud Empower Lightning components.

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

A field set is a grouping of fields you create and then add to an object. Since these field sets are part of the Health Cloud managed package, you have limited editing options. You can change the order of fields in the field set or remove fields. To add fields, you must create a different field set and use it in place of the delivered field set. The following table shows field sets and their related components that are delivered with Health Cloud.

   
| Field Set | Related Object | Component | Description |
| --- | --- | --- | --- |
| HcPatientInfoFields | User | Care Team for Health Cloud Empower | Controls which fields appear for the person who is the center of the site. |
| HcTeamMemberInfoFields | User | Care Team for Health Cloud Empower | Controls which fields appear in the site for team members who aren’t patients or members. |
| HcCarePlanTaskFields | Activities | Care Plan Tasks for Health Cloud Empower | Controls which fields appear for tasks in the site. |

1. From the management settings for the related object, go to Field Sets.
2. Click **New**. You can also clone the field set and edit the cloned field set.
3. Enter a **Field Set Label**. Field Set Name is autopopulated. Keep it as is.
    
    Field Set Label is the name presented to subscribers who install the field through a managed package.
4. In the **Where is this used?** area, provide a brief description of which pages use the field set, and for what purpose.
5. Click **Save**.
6. To add fields to the field set, drag the fields from the object palette and drop them into the Available for the Field Set or the In the Field Set container. The fields in the In the Field Set container are visible by default.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note In the field set, you can span to fields that reference multiple objects. When you span a field into a field set that references multiple objects, you can only span to the Name object.
    
    You can drag a field from one container to the other. The vertical order of the In the Field Set list indicates the order in which the fields render on pages.
7. To remove a field from the field set, drag the element back to the object palette, or click the ![Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/remove.png) icon next to the element.
8. To make a field required, double-click the element or click the wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/wrench.gif)) next to it and select the Required checkbox.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note ![Missing Value in Field icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/required.gif)―Indicates that the field is required and must have a value to save the record.
9. Save your work.

#### See Also

- [Care Plan Selector for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_selector.htm&release=264.0.0&type=5 "The Care Plan Selector for Health Cloud Empower component is a picklist that helps an Experience Cloud user select a specific person's care plan.")
- [Care Programs for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_programs.htm&release=264.0.0&type=5 "The Care Programs component displays the programs a user is enrolled in. If your organization has adopted the Program Management data model, you can use this to provide personalized information to users by various channels, such as an Experience Cloud site or a mobile health app.")
- [Care Team for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_team_list_properties.htm&release=264.0.0&type=5 "The Care Team for Health Cloud Empower component shows all the members of a patient's care team so they can work together in an Experience Cloud site.")
- [Care Plan Tasks for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_plan_tasks.htm&release=264.0.0&type=5 "The Care Plan Tasks for Health Cloud Empower component helps Experience Cloud users see tasks associated with a care plan. Members can choose to see either their incomplete or complete tasks.")
- [Timeline for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_timeline.htm&release=264.0.0&type=5 "The Timeline for Health Cloud Empower component enables patients who are logged in to the site to see their past, current, and future healthcare events.")
- [Developer Guide: Create Custom Health Care Empower Components](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/dev_create_empower_components.htm)