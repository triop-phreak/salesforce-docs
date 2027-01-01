---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8d35cd02eca19ca4de55d203785d10d3cb9f33245f57d865f3ae5dcb3ec5147
title: Monitor Scheduling History in Field Service with Service Appointment Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_service_appointment_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_service_appointment_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8603714a1b3c6318f870fed53d0c01b914a32b39a14812e5cb33bade2230b69b
description: Keep track of changes made to service appointments with Service Appointment Lifecycle. This makes it easy to see what happened to an appointment and to quickly resolve any related issues.
products:
  - Field Service
release: "264"
---
# Monitor Scheduling History in Field Service with Service Appointment Lifecycle

Keep track of changes made to service appointments with Service Appointment Lifecycle. This makes it easy to see what happened to an appointment and to quickly resolve any related issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Service Appointment Lifecycle lets dispatchers, service managers, and Salesforce admins have a clear view of service appointment scheduling history. It helps you track changes to key service appointment details related to scheduling, such as service resource, duration, and scheduled start and end times, and see who made them.

This information shows on the service appointment record page and helps you easily spot and review scheduling issues. Each change is also saved to the Field Service object change record page where you can see additional information related to the change.

For example, if a scheduled service appointment is unscheduled, Service Appointment Lifecycle shows you who made the change and what scheduling details were changed. If the change was made by optimization and you want to know why the appointment was unscheduled, you can find the reason under Activity Details on the Field Service Object Change record page.

With Service Appointment Lifecycle, service managers and Salesforce admins can also gain valuable insights into how dispatchers, optimization services, and Agentforce agents manage service appointments. By reviewing the information in the Field Service object changes list view and using the platform’s capabilities to create charts, you can identify and analyze patterns and trends and create reports to better manage the scheduling process. For example, you can identify who makes mostly manual updates versus who accepts the optimization’s scheduling, and how many scheduling activities and detail updates exist for each service appointment.

![Service Appointment Lifecycle UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_sa_lifecycle.png)

- **[Set Up Service Appointment Lifecycle](https://help.salesforce.com/s/articleView?id=service.pfs_service_appointment_lifecycle_set_up.htm&release=264.0.0&type=5)**  
    Configure your Service Appointment Lifecycle settings.
- **[Access Service Appointment Lifecycle](https://help.salesforce.com/s/articleView?id=service.pfs_service_appointment_lifecycle_access.htm&release=264.0.0&type=5)**  
    View the scheduling history of a service appointment.