---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 915e0248029449eee9ac450af57f26305d4f58f582e134650773b5e54a74ec6c
title: Work in the Field Service Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e568c225705a0a373687cbc4dfa404db6f14c2050d16834b11bf155bbf60e093
description: The Scheduling Console provides a seamless, accessible dispatching experience by focusing on usability, productivity, and high performance. As of Summer '26, it replaces the original Classic Dispatch Console in Field Service and Operations.
products:
  - Field Service
release: "264"
---
# Work in the Field Service Scheduling Console

The Scheduling Console provides a seamless, accessible dispatching experience by focusing on usability, productivity, and high performance. As of Summer '26, it replaces the original Classic Dispatch Console in Field Service and Operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Watch the video to see how the Scheduling Console transforms dispatchers from reactive schedulers into strategic orchestrators.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

- The Scheduling Console is available to Experience Cloud site users. LWR sites aren't supported.
- In orgs created in Winter ’27 or later, Scheduling Console is enabled by default.

Built using Lightning Web Components and developed with extensive customer input, the Scheduling Console features an intuitive, sleek UI that reduces cognitive load and ensures easy navigation. To maximize output, the console supports high-performance workflows and multi-screen configurations, allowing dispatchers to manage dynamic Field Service environments with fewer clicks and zero friction. This efficiency is underpinned by a powerful Core Java and GraphQL backend that delivers a lightning-fast experience, utilizing server-side filtering and lazy loading to maintain rapid responsiveness even when processing thousands of service appointments and service resources simultaneously.

![Scheduling console UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_ui.png)

- **[Get Started with the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_get_started.htm&release=264.0.0&type=5)**  
    The Scheduling Console is the new dispatching workspace for Field Service, built to replace the Classic Dispatch Console. The two consoles can coexist during the transition period, giving you time to migrate before the Classic Dispatch Console is retired.
- **[Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5)**  
    Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.
- **[Give Dispatchers Read-Only Access to the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_read_only.htm&release=264.0.0&type=5)**  
    Let certain dispatchers view the Scheduling Console without the risk of unintended changes.
- **[Migrate Service Appointment Lists](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_migrate_appt_lists.htm&release=264.0.0&type=5)**  
    Migrate your existing custom service appointment lists from the Classic Dispatch Console to the Scheduling Console. The migration copies your lists and doesn't affect the originals.
- **[Configure the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_customize_settings.htm&release=264.0.0&type=5)**  
    Adjust the layout, features, and policies of the Scheduling Console to give dispatchers the tools they need to work efficiently.
- **[Custom Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&release=264.0.0&type=5)**  
    Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header.
- **[Control Your Work Environment in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_work_environment.htm&release=264.0.0&type=5)**  
    Focus the Scheduling Console on the service territories, appointments, and resources that matter most to you. Set Gantt and appointment list preferences, and apply color palettes to spot key appointment details at a glance. Filter by skill or resource type to cut visual noise, then show or hide the map and its layers to fit your workflow.
- **[Features of the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_features.htm&release=264.0.0&type=5)**  
    Learn how the Scheduling Console works in Field Service and Operations.
- **[Keyboard Shortcuts in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_keyboard_shortcuts.htm&release=264.0.0&type=5)**  
    Use keyboard shortcuts to navigate the Gantt, switch views, and act on service appointments faster in the Scheduling Console.
- **[Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_actions.htm&release=264.0.0&type=5)**  
    Learn about the actions available in the Scheduling Console to manage service appointments, service resources, and resource absences.
- **[Service Appointment List in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_appt_list.htm&release=264.0.0&type=5)**  
    View service appointments in the Scheduling Console using a standard list view that supports global search and other functionalities.
- **[Map Views and Routes in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_map_views.htm&release=264.0.0&type=5)**  
    The map in the Scheduling Console gives dispatchers a clear geographical view of service resources and service appointments, with routes displayed directly.
- **[Popovers in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_popovers.htm&release=264.0.0&type=5)**  
    Popovers consolidate key information and actions into one unified view for the Service Appointment, Service Resource, Resource Absence, Capacity-Based Resource Tile, Service Territory, and Service Territory Member records. Your dispatchers get quick access to details without navigating away.
- **[Optimization in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_optimization_parent.htm&release=264.0.0&type=5)**  
    Use optimization to automate scheduling decisions, resolve conflicts, and maximize resource efficiency directly from the Scheduling Console.
- **[Plan Long-Cycle Work in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_long_term_views.htm&release=264.0.0&type=5)**  
    Use long-term Gantt views to plan long-cycle work across weeks and months. You can balance regional workloads, see true availability, and manage appointments that span an extended horizon.
- **[Manage Complex Work in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_complex_work.htm&release=264.0.0&type=5)**  
    Use the Scheduling Console to manage and coordinate complex, multi-appointment jobs in one place.
- **[Activity Tracker in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_activity_tracker.htm&release=264.0.0&type=5)**  
    The Activity Tracker gives dispatchers a centralized, real-time view of all scheduling and optimization processes running in the Scheduling Console, so they can stay informed and in control while continuing their dispatching work.

#### See Also

- [Trailhead: Scheduling Console: Quick Look](https://trailhead.salesforce.com/content/learn/modules/scheduling-console-quick-look)
- [Add the Scheduling Console to an Experience Builder Site](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_console_community.htm&release=264.0.0&type=5 "Add the Scheduling Console to an Aura site to give Experience Cloud site users access to its scheduling capabilities.")
- [Field Service Limits and Limitations](https://help.salesforce.com/s/articleView?id=service.fs_limits.htm&release=264.0.0&type=5 "Learn about the limits and limitations of Field Service and Operations.")
- [Agentforce for Field Service Dispatchers](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_dispatchers_parent.htm&release=264.0.0&type=5 "Supercharge the efficiency of your dispatchers by using Agentforce.")