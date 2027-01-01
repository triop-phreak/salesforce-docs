---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a45411ac24fb6bced6b6da108abc2976227714ba4c04a30e0601cba9c11e0de3
title: Configure the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_customize_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_customize_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc34629be425352b226e286364462362602a9435a25d4c1a85319291981c2212
description: Adjust the layout, features, and policies of the Scheduling Console to give dispatchers the tools they need to work efficiently.
products:
  - Field Service
release: "264"
---
# Configure the Scheduling Console

Adjust the layout, features, and policies of the Scheduling Console to give dispatchers the tools they need to work efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The Scheduling Console Settings page is where you manage and configure how the Scheduling Console works for your team. These settings can be adjusted at any time.

Access the Scheduling Console Settings page from Setup. Enter Scheduling Console Settings in the Quick Find box, then select **Scheduling Console Settings**.

**Display & Visibility**

 
| Setting | Description |
| --- | --- |
| Show Secondary Territory Members on Gantt | Show service resources assigned to multiple territories on the Gantt under their secondary territory membership. When turned off, only primary territory members are shown. For considerations about showing secondary territory members, see [Filter the Field Service Gantt by Service Territory](https://help.salesforce.com/s/articleView?id=service.pfs_territory.htm&type=5&language=en_US). |
| Mark as Offline | Set the number of minutes that a service resource can be inactive before they're marked as offline. If the Online Offset field on the Service Resource object has a value, it overrides this setting. |
| Start of week | Select the first day of the week that shows on the Gantt. |

**Actions**

Add custom actions that launch a Lightning Web Component or flow, call an Apex class, or open a Visualforce page. Actions can appear on records or specific console sections, like the Gantt.

To create a custom action, click **Manage** to open the Create Custom Actions dialog.

![Create Custom Actions dialog with configuration options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_settings_page_custom_actions_modal.png)

- Click **\+ New Action** (1).
- Select an **Action Categories** option: Service Appointments, Mass Actions, Service Resources, Resource Absences, or Breaks (2).
- Enter a name in the **Action Name** field (3).
- Under **Action Type**, select how the action is triggered: Lightning Web Component, Flow, Apex Class, or Visualforce Page (4).
- Select the component, flow, Apex class, or page in the corresponding field (5). See [Custom Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&release=264.0.0&type=5 "Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header.").
- Select a **Required Custom Permission** to control which users can see the action (6).
- Save your changes (7).

After saving, you can select a custom action from the side panel to edit or delete it.

**Layout**

 
| Setting | Description |
| --- | --- |
| Service Appointment Lifecycle | Allow tracking of service appointment scheduling history on appointment records and in the service appointment side panel. See [Monitor Scheduling History with Service Appointment Lifecycle](https://help.salesforce.com/s/articleView?id=service.pfs_service_appointment_lifecycle.htm&type=5&language=en_US). |
| Create the Lightning page for the appointment side panel | When selected, a Lightning page for the appointment side panel will be created and made available to users. The page allows users to view appointment information directly in the console side panel and update relevant fields. |
| Service Appointment Side Panel | Select a Lightning page that includes the appointment details dispatchers see in the service appointment side panel. The panel shows additional information from the service appointment record. Click **Open in App Builder** to customize the page in Lightning App Builder. See Customize the Service Appointment Side Panel in [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&type=5&language=en_US). |

**Scheduling Behavior**

 
| Setting | Description |
| --- | --- |
| Scheduling Policy | Select the default scheduling policy for the console and auto-scheduling. |
| Gantt Snap Time Interval | Set the snap time interval, in minutes, for service appointments and resource absences that are dragged or adjusted on the Gantt. |
| Maximum Travel Time Shown on Gantt | Set the maximum travel time, in hours, to show on the Gantt. Travel times exceeding this limit are hidden. A value of 0 hides all travel. |