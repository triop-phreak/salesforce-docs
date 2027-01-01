---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f67db93bde400bc5c5893519f8149cfc3aceb1debbb2ce12f6277848ff09b2
title: New and Changed Invocable Actions in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_hc_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hc_invocable_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 082f5ffef0738281a0f5e6085d1d3bc9983814646107fce19ac488a413c7e2fa
description: Use the new invocable actions in Health Cloud.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Invocable Actions in Health Cloud

Use the new invocable actions in Health Cloud.

Create a template service appointment with a status of Cancelled to manually schedule home visits

Use the new the createTemplateOfServiceAppt action.

Schedule multiple addresses for the home visits manually

Use the new workPlanTemplateId and serviceAppointmentAddress with the scheduleHomeVisitsManually action.

Schedule service appointments for recurring home visits using user-defined home visit address

Use the new workPlanTemplateId and serviceAppointmentAddress with the scheduleRecurringHomeVisit action.

#### See Also

- [_Salesforce Developer Guide_: Create Template of Service Appointment Action](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/actionsobj_create_template_appointment_service.htm)
- [_Salesforce Developer Guide_: Schedule Home Visits Manually Action](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/actions_obj_schedule_home_visits_manually.htm)
- [_Salesforce Developer Guide_: Schedule Recurring Home Visit Action](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/actions_obj_schedule_recurring_home_visit.htm)