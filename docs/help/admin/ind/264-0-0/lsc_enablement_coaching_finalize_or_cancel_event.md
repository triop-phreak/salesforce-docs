---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fce338356eaf5650786b93c39ca6c11fbe6d8c459d301a4117e27ad3dba30b98
title: Finalize or Cancel an Enablement Coaching Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_finalize_or_cancel_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_finalize_or_cancel_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11cd45897d47a7a9714127b1fe77b832da467a714e4088a6ecdc05d9f3e73ef1
description: As a coach, you can complete an acknowledged event or cancel an event. Finalizing the evaluation completes the lifecycle, while cancellation preserves a read-only record before the evaluation lock point.
products:
  - Life Sciences
release: "264"
---
# Finalize or Cancel an Enablement Coaching Event

As a coach, you can complete an acknowledged event or cancel an event. Finalizing the evaluation completes the lifecycle, while cancellation preserves a read-only record before the evaluation lock point.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d79382e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d79382e68 ">To finalize or cancel an event:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79382e68 ">Manage Enablement Coaching</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79382e68 ">Edit access to the assigned event</td>

          </tr>
        </tbody>
      </table>

## Finalize an Acknowledged Event

Move an acknowledged Enablement Coaching event to Completed status.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Open an enablement coaching event that’s in Acknowledged status.
3. Verify whether the coachee has acknowledged the evaluation.
4. Click **Finish**.
    
    The event moves to the Completed status and is read-only.

## Cancel an Event

Cancel an Enablement Coaching event before its evaluation lock point and preserve it as a read-only record.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Open an enablement coaching event that’s not in a lock point.
3. Click **Cancel**.
    
    The event moves to Cancelled and becomes read-only. It remains available in applicable list views but doesn’t appear in Calendar.