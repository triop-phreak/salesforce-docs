---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddeece1f1d4838e6b4696d60bc8355be94af954a8400ed4510c0b66cf2b4944f
title: Schedule a Field Service Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_bundling_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_bundling_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dfca07e9b649070cdbf7b9ee0847840ca51996ee89a194fc5ec6188103127bf
description: After you bundle service appointments, then schedule the bundle appointment to a service resource.
products:
  - Field Service
release: "264"
---
# Schedule a Field Service Bundle

After you bundle service appointments, then schedule the bundle appointment to a service resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86062e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86062e72 ">To manage bundles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86062e72 ">Field Service Dispatcher</td>

          </tr>
        </tbody>
      </table>

You can schedule bundle appointments by using any standard scheduling method, such as drag-and-drop scheduling from the Classic Dispatch Console Gantt, schedule actions, Get Candidates, Appointment Booking, or optimization. You can’t schedule individual bundle member service appointments. Instead, you schedule the bundle appointment itself. This is the job that gets scheduled to a resource, with the bundle member service appointments as related entities.

Use the Exclude Bundle Members filter to view only bundle service appointments on the Classic Dispatch Console Gantt. Filtering lets you focus on scheduling bundle appointments without being distracted by bundle member appointments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note You can create custom filters according to your organization’s needs. If you want to create custom filters related to bundles, ask your Salesforce admin to add the Bundle and Bundle Member fields to the Field Sets on the Service Appointment object. You can then use these fields in criteria for custom filter views with the Classic Dispatch Console.