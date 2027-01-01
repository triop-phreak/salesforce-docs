---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbb4ecd45d5d291d45a62322189f6b40e4968c90002a867289d9b1efa96c4ab
title: Create a Bundle Policy for Group Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_bundle_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_bundle_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b65227b5c0fae5e29065675b5a84c6946bd4296c40cd3e34107456bbf24e170
description: Enable your home health agency to schedule group visits by defining an appointment bundle policy. Bundle policies determine how Home Health combines multiple patient visits into a single group visit.
products:
  - Health
release: "264"
---
# Create a Bundle Policy for Group Visits

Enable your home health agency to schedule group visits by defining an appointment bundle policy. Bundle policies determine how Home Health combines multiple patient visits into a single group visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216671e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216671e60 ">To create an appointment bundle policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216671e60 ">Field Service Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

Appointment bundle policies and the Bundle Home Healthcare Visits flow work together to combine individual patient visits into a group visit. Home Health assigns a single care resource to the group visit to cater to all the patients in one go.

1. From the App Launcher, go to **Appointment Bundle Policies**.
2. Click **New**.
3. Enter the name as Home Health Default Bundle Policy.
4. Select **Manual Bundling**.
5. In Priority, enter a number that indicates the priority level for this bundle policy. The lowest number has the highest priority.
6. In Limit Amount of Bundle Members, enter the maximum number of patient visits to bundle into a group visit. We recommend setting the limit as 30 or below.
7. Configure the filter criteria and duration calculation as needed.
8. Save your changes.

Your schedulers can now seamlessly schedule a group visit.

#### See Also

- [_Salesforce Help_: Schedule Group Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_group_visits.htm&type=5&language=en_US)