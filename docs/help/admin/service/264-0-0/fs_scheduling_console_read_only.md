---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2011c7fd68051eaaffb8491d5d3c59eacc4c51cc96f984c6c489c957da8ea8a
title: Give Dispatchers Read-Only Access to the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_read_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_read_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4acaddfee9f0f084dcabda32dc6cae61d93658d4bcaa1dc9f1d63c9b64c7cd32
description: Let certain dispatchers view the Scheduling Console without the risk of unintended changes.
products:
  - Field Service
release: "264"
---
# Give Dispatchers Read-Only Access to the Scheduling Console

Let certain dispatchers view the Scheduling Console without the risk of unintended changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Read-only dispatchers can view appointments, service resources, and the map in the Scheduling Console, but can’t create, edit, reschedule, or delete anything. A persistent **Read-Only** badge reminds them of their access level.

![Scheduling Console header showing the Read-Only badge and a tooltip explaining that read-only access doesn’t allow scheduling appointments or making changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_read_only_badge.png)

To give a dispatcher read-only access, remove every permission that grants editing access from their permission set.

1. From Setup, find and select **Permission Sets**.
2. Select the permission set assigned to the dispatchers you want to give read-only access to, or create a new permission set for them without the permissions details in these steps.
3. Under Apps, select **App Permissions** and click **Edit**. Under **Scheduling Console**, deselect the following user permissions, then save your changes.
    
    - Run Global Optimization
    - Run In-Day Optimization
    - Run Resource Schedule Optimization
4. Under Apps, select **Custom Permissions** and click **Edit**. Remove the following permissions from the enabled custom permissions, then save your changes.
    
    - Create Absences from Gantt
    - Gantt - Show Change Status Action
    - Gantt - Show Pin Service
    - Gantt - Show Unschedule
    - Gantt and List - Bundle and Unbundle
    - Gantt and List - Show Get Candidates
    - Gantt and Map - Enable Drag And Drop
    - Gantt Palettes Edit
    - Polygons - create\\update
    - Resource Schedule Optimization
    - Schedule

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Other permissions can also grant editing access, such as permissions for custom actions that you’ve created or permissions related to Rebooking with Agentforce. Review every permission set assigned to the dispatcher to confirm that none of them grant editing access.