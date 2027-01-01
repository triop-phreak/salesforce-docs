---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8f7e64fe682e99ef4859cd047fbd7a76f18deba28d0ea6b9b7fe2b969e96474
title: Set the Capacity Limit for a Service Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_the_capacity_limit_for_a_service_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_the_capacity_limit_for_a_service_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b1734f61c506a19f9f8928bc4fc6a6b5e7f2e6e56082a21a0264af35e0a93ae
description: Specify the number of appointments that can be scheduled for a shift work type.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set the Capacity Limit for a Service Territory

Specify the number of appointments that can be scheduled for a shift work type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45850e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45850e66 ">To edit service territories: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45850e66 ">Edit on service territories </td>

          </tr>
        </tbody>
      </table>

If you don’t set the service appointment limit type, then Salesforce Scheduler doesn’t validate the service appointment limit for shift work topics.

1. From the App Launcher, click **Service Territories**.
2. Select the service territory that you want to edit.
3. For Service Appointment Limit Type, select the type of limit for capacity.
    - Maximum Limit: Maximize appointments for a specific shift work topic in the shift.
    - Achievable Limit: Distribute the support of appointments across multiple supported shift work topics.
4. Save your changes.