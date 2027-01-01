---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7fbe6d3b0ecc9acccf97e7ea540ed6fa978f30f44ed3f93062b73848b2c5485
title: "Field Service for Energy and Utilities: Short Cycle Work (Managed Package)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_short_cycle_work_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_short_cycle_work_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 736feff5d3cb2a9a87a4f9f6e070606506bc77535f562b4a2cfc64e7b738dc29
description: Enable mobile workers to access and complete service appointment tasks on the field service mobile app.
products:
  - Energy and Utilities
release: "264"
---
# Field Service for Energy and Utilities: Short Cycle Work (Managed Package)

Enable mobile workers to access and complete service appointment tasks on the field service mobile app.

![Managed Package App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/managedpackageicon_041724_zh.png) This app is part of the Energy and Utilities Cloud managed package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Short Cycle Work is supported only on orgs using OmniStudio Standard and Standard OmniStudio Content and Runtime. See [Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&release=264.0.0&type=5 "Learn more about the versions of OmniStudio and how to tell which version you're using.").

Short Cycle Work is built using Flow Builder and [Field Service](https://help.salesforce.com/s/articleView?id=service.fs_overview.htm&type=5&language=en_US). For information about flows, see [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US). For information about the flows on the Field Service app, see [Add Flows to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow.htm&type=5&language=en_US).

Short Cycle Work comes with a sample template tailored to predefined utility scenarios such as:

- Gas meter replacement
- Meter turn-on/move in
- Meter turn-off/move out

When a service agent creates a work order for a customer account, a service appointment and work plan are automatically associated with with the work order. The associated work plan depends on the selected work type. For more information about work orders, work plans, and work steps, see [Manage Field Service Work Orders](https://help.salesforce.com/s/articleView?id=service.fs_manage_wo.htm&type=5&language=en_US).

A service appointment that is scheduled and dispatched is visible for the mobile worker on the Field Service Mobile app. The mobile worker can browse through the steps in a work plan and mark them as completed. This triggers the flows associated with each work step. The work plan steps on the Field Service Mobile app are fetched from the steps in the flow. For example, the health and safety check instructions are in the Health And Safety Checks screen element of the sample flow.

The flow also captures the input from the mobile worker, and updates the associated objects automatically. For example, when a meter reading is captured, it is automatically stored in the **Meter Read** field under the Asset Attributes for the Gas Meter asset.

- **[Learn About Short Cycle Workflows](https://help.salesforce.com/s/articleView?id=ind.about_short_cycle_work_flows.htm&release=264.0.0&type=5)**  
    For a field technician to successfully complete short cycle work, they need to do a series of safety checks and gather details at the right time. The Field Service for Energy and Utilities: Short Cycle Work app provides a template of tasks and service-related data to support mobile workers.
- **[Set Up Short Cycle Work](https://help.salesforce.com/s/articleView?id=ind.energy_staticresources_set_up_target_org_for_short_cycle_work.htm&release=264.0.0&type=5)**  
    Setting up Energy & Utilities: Short Cycle Work requires that you configure your Salesforce org, download and deploy components, and configure permissions.
- **[Download and Deploy Short Cycle Work Components](https://help.salesforce.com/s/articleView?id=ind.energy_download_short_cycle_work_to_a_spring_24_or_later_org.htm&release=264.0.0&type=5)**  
    Short Cycle Work components are available to you as static resources in your Salesforce org. To use these components, download and then deploy them into your org.
- **[Post Deployment Steps for Short Cycle Work](https://help.salesforce.com/s/articleView?id=ind.energy_post_migration_steps_for_short_cycle_work.htm&release=264.0.0&type=5)**  
    After downloading and deploying the Short Cycle Work static resources, complete these post-deployment steps.
- **[Create a Service Appointment](https://help.salesforce.com/s/articleView?id=ind.energy_launch_a_service_appointment_.htm&release=264.0.0&type=5)**  
    Create a service appointment in Field Service to assign work to mobile workers.