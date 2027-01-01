---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b7053ce7948e91c969f8c4e7ef09fead9b593d71eba15a6b470e8cd80128d87
title: Guidelines for Creating Service Resources for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_resource_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_resource_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6eda06d328523a0bbe212a4afab564fb2e7715e272b6e63ebbb9193b6fda56a
description: Learn how to view, create, and manage service resources to keep your field service operation running smoothly.
products:
  - Field Service
release: "264"
---
# Guidelines for Creating Service Resources for Field Service

Learn how to view, create, and manage service resources to keep your field service operation running smoothly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## View Service Resources

View service resources on the Create Service Resources page in Guided Setup or the Service Resources tab. In addition:

- Resources that are assigned to a service appointment appear in the Assigned Resources related list on the appointment detail page.
- Resources that belong to a service territory appear in the Service Territory Members related list on the territory detail page.
- Resources that belong to a service crew appear in the Service Crew Members related list on the service crew detail page.

## Create Service Resources

[Create service resources](https://help.salesforce.com/s/articleView?id=service.fs_create_resources.htm&type=5&language=en_US) from the Create Service Resources page in Guided Setup or the Service Resources tab. Service resources can represent users _or_ groups of users (known as service crews). When creating service resources, follow these guidelines:

- To create a service resource that represents a user, select the user in the User lookup field and select a Resource Type of Technician.
- To create a service resource that represents a service crew, select the crew in the Service Crew field and select a Resource Type of Crew. Service resources that are crews can’t be activated unless the crew has at least one active member.

## Assign Service Resources to Service Appointments

Manually assign a resource to a service appointment by scheduling an appointment to the service resource in the Classic Dispatch Console or by using automated scheduling mechanisms. When you assign a service appointment to a crew, Managed Package allocates crew members to the appointment at relevant events during the appointment’s workflow. See [Manage Field Service Crew Membership.](https://help.salesforce.com/s/articleView?id=service.pfs_manage_crews.htm&type=5&language=en_US)

We recommend manually creating only one Assigned Resource record per service appointment.

## Deactivate Service Resources

For tracking purposes, resources can only be deactivated, not deleted. To deactivate a user, deselect **Active** on their detail page.

Service resources that belong to service crews can’t be deactivated. If you deactivate a service resource, make sure to update records that were associated with that resource. For example, if a deactivated service resource was a required resource for an account, update that account to prevent scheduling issues.

Deactivating a user deactivates the related service resource. You can’t create a service resource that is linked to an inactive user.

Reactivating a user doesn’t reactivate the related service resource. If you reactivate a user, you must reassign the user permissions to activate that service resource.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note After a user account is deactivated, the user is no longer visible on the Gantt. Let’s say a user just left your company. To enable the dispatcher to work on the user’s service appointments and prevent the user from logging in to your organization, freeze the user account before deactivating the user. Keep in mind that even though the user account is frozen, the service appointment can be assigned to a service resource related to the user.

## View Service Resource Schedules

The Service Appointments related list shows all appointments that a resource is assigned to, while the Absences related list shows define periods of time when the resource is unavailable to work. The Service Resource Availability work rule type ensures that resources aren’t assigned to appointments when they’re absent. Otherwise, resources can be manually assigned to appointments that conflict with their absences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Create a trigger that sends an approval request to a supervisor when a resource creates an absence.

#### See Also

- [Service Resource Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_resource_fields.htm&release=264.0.0&type=5 "Service resources, resource absences, resource capacity records, assigned resources, and resource preferences have these fields. Sometimes certain fields aren’t visible or editable depending on your page layout and field-level security settings.")
- [Create Service Crews for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_crews.htm&release=264.0.0&type=5 "Set up teams who can be assigned to field service appointments as a unit. A service crew is a group of service resources whose combined skills and experience make them a good fit to work together on appointments. For example, a wellhead repair crew might include a hydrologist, a mechanical engineer, and an electrician.")
- [Freeze or Unfreeze User Accounts](https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm&type=5&language=en_US)