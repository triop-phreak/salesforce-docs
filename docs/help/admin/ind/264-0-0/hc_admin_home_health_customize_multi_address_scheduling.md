---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f975f723c2c52d754b2ce41909ce3ca9edd063b3a8dc1f7b960d7c5f9cf80de
title: Customize Multi-Address Scheduling of Home Healthcare Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_customize_multi_address_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_customize_multi_address_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4b121d63a31807aead24b384c03a5fe02cbdb6ecfd2cf62218db0acb7f679f8
description: Help your schedulers create and select only active addresses when scheduling home healthcare visits. Add the Active field to the Contact Point Address default page layout. Also, update the Select Address for Home Healthcare Visits flow and the Schedule Home Healthcare Visits flow.
products:
  - Health
release: "264"
---
# Customize Multi-Address Scheduling of Home Healthcare Visits

Help your schedulers create and select only active addresses when scheduling home healthcare visits. Add the Active field to the Contact Point Address default page layout. Also, update the Select Address for Home Healthcare Visits flow and the Schedule Home Healthcare Visits flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171518e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171518e60 ">To update page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171518e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171518e60 ">To update and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171518e60 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. Add the Active field to the Contact Point Address page layout.
    1. From Setup, go to Object Manager, and then select **Contact Point Address**.
    2. Click **Fields & Relationships**, and then select the **Active** field.
    3. Click **Set Field-Level Security** and select the **Visible** checkbox for all the profiles that require access.
    4. Save your changes.
2. To show only active contact point address records while scheduling a visit, update the Select Address for Home Healthcare Visit flow.
    1. From Setup, go to Flows, and then select **Select Address for Home Healthcare Visit**.
    2. Open the **GetContactPointAddresses** element.
    3. To add a new condition, click **Add Condition**.
    4. Select the field as **Active**, operator as **Equals**, and value as **True**.
    5. Click **Save As New Flow** and enter a name, API name, and description for the new flow.
    6. Save and activate the flow.
3. To create contact point address records of Active status while scheduling a home visit, update the Schedule Home Healthcare Visit flow.
    1. From Setup, go to Flows, and then select **Schedule Home Healthcare Visit**.
    2. Open the **CreateContactPointAddress** element.
    3. In the Set Field Values for the Contact Point Address section, click **Add Field**.
    4. Select the field as **Active** and value as **True**.
    5. Click **Save As New Flow** and enter a name, API name, and description for the new flow.
    6. Save and activate the flow.

#### See Also

- [_Salesforce Help_: Schedule Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visits.htm&type=5&language=en_US)