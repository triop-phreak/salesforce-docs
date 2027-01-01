---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b2c6b2de94473c43d4520285543f22e937344613eb691b31e29e1bc83562add
title: Set Up Activity Logging in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_check_in_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_check_in_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eebf4a097246d35f92e840ec03577eff81c3f70a19f2245ee04b16e24957e098
description: Let field users create records for leads and accounts and log visit activities from a map. A rep can use Click2Create to capture a new lead, then use Check In to log the visit on the account.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Set Up Activity Logging in Salesforce Maps

Let field users create records for leads and accounts and log visit activities from a map. A rep can use Click2Create to capture a new lead, then use Check In to log the visit on the account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3966e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3966e78 ">To configure Maps features:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3966e78 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Click2Create

1. Select the Lead or Account object in Object Manager.
2. Select **Field Sets** | **New**.
3. Enter a name for the field set, and describe where it's used.
4. Add the fields that you want users to complete.
5. Map the fields to the Salesforce record fields.
6. Add the Click2Create button to the appropriate button sets, and assign the button sets to the relevant permission groups.

## Check In and Check Out

**Custom Disposition (Optional)**

1. Select the Task object in Object Manager.
2. Select **Field Sets** | **New**, enter a name, and then save.
3. Add the fields that users complete when they check in, for example meeting comments, to the Salesforce Maps Custom Disposition field set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_note.png)

Note You can't use a custom disposition with a dependent picklist, and required-field enforcement can differ between Check In and Check Out. For details and workarounds, see [Salesforce Maps Troubleshooting](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_troubleshooting.htm&release=264.0.0&type=5 "Resolve common Salesforce Maps issues with this quick reference.").

**Activity Settings**

1. Find the Salesforce Maps package, and then click **Configure**.
2. Select **Settings** | **Activity Settings**.
3. Select the field set that you created in **Custom Disposition**, and then save.

**Per-Base-Object Check In Settings**

1. Find the Salesforce Maps package, and then click **Configure**.
2. Select **Base Object** | **Edit Existing** (or **Create New**), and then select the object.
3. Set the options.
    - **Post To**—create a Chatter post, a task, an event, or a combination.
    - **Verification Distance**—require mobile users to be within a given distance of the record's geolocation to check in.
    - **Chatter Body**—the content of Chatter posts, including field macros.

**Automatic Check Out (Optional)**

1. Find the Salesforce Maps package, and then click **Configure**.
2. Select **Permission Groups**, create or select a group, click **Edit**, select **Auto Check Out**, and then save.

Checking in logs an activity and marks it complete. If you require notes, include a custom disposition.