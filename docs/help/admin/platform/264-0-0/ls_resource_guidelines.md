---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a6359e68fa6e3a91923af88d41ad05dbc7b97d84dc5cc9c3aabfb74ca8365de
title: Guidelines for Managing Service Resources in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_resource_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_resource_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7aed8d95b3439db2fb9ec282c7ee18ce777ed1f44d9b2e560b681ddd3587354
description: Learn how to manage your service resources.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Guidelines for Managing Service Resources in Salesforce Scheduler

Learn how to manage your service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

View Service Resources in Salesforce Scheduler

View service resources on the Service Resources tab. In addition:

- Resources that are assigned to a service appointment appear in the Assigned Resources related list on the appointment detail page.
- Resources that belong to a service territory appear in the Service Territory Members related list on the territory detail page.

Create Service Resources in Salesforce Scheduler

Create service territories from the Service Territories tab in Salesforce. After you create a territory, you can add members to the territory via the Service Territory Members related list. Service territory members are resources who work within the territory and associating the members with a territory ensures that they’re assigned to appointments near their home base. To create a service resource that represents a user, select the user in the User lookup field and select a Resource Type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note When Omni-Channel (Service Cloud) and Salesforce Scheduler coexist in an org and have a common service resource, always create two records for that service resource. One with the resource type as Agent for Omni-Channel and the other with the resource type as Technician for Salesforce Scheduler.

Assign Service Resources in Salesforce Scheduler

Assign a resource to a service appointment via the Assigned Resources related list on the appointment detail page. If needed, you can modify the related list layout from the Assigned Resources node in Setup. You can assign multiple resources to an appointment. To access assigned resource records, ensure that you’ve access to service appointments.

Deactivate Service Resources in Salesforce Scheduler

For tracking purposes, resources can only be deactivated, not deleted. To deactivate a user, deselect Active on their detail page. To deactivate a service resource, deselect Active on the service resource detail page. You can’t create a service resource that's linked to an inactive user.

View Service Resource Schedules in Salesforce Scheduler

For tracking purposes, resources can only be deactivated, not deleted. To deactivate a user, deselect Active on their detail page. To deactivate a service resource, deselect Active on the service resource detail page. You can’t create a service resource that's linked to an inactive user.

The Service Appointments related list shows all appointments that a service resource is assigned to, while the Absences related list on a service resource lets you define periods of time when a service resource is unavailable to work.

#### See Also

- [Configure Who Can Be a Service Resource](https://help.salesforce.com/s/articleView?id=platform.ls_manage_perms.htm&release=264.0.0&type=5 "Service resources are individual users in your org who can attend appointments with clients. Before you can create service resources, create or identify users who you want to be available as service resources. Then, assign them the Salesforce Scheduler permission set license via a permission set to make them available for appointments.")
- [Service Resource Absences in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_service_resource_absences_in_salesforce_scheduler.htm&release=264.0.0&type=5 "Use absences to specify time periods that a service resource is unavailable to attend service appointments for.")