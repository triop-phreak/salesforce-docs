---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8421172623e2a76afcafaa23c6e0bc96fb7b33a613f4a93d91b2ec7d53af7d03
title: Retrieve List of Assigned Service Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_get_assigned_service_resources_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_get_assigned_service_resources_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15cb1c3da1ce3359715edaafa090083effd7189f81ea627fe96f655b9f135b64
description: To retrieve the service resources assigned to a service appointment, configure a Get Records element.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Retrieve List of Assigned Service Resources

To retrieve the service resources assigned to a service appointment, configure a Get Records element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38294e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38294e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38294e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38294e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38294e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. In Flow Builder, from the Elements panel, drag **Get Records** onto the canvas.
2. Enter a name, such as Get Assigned Resources, and an API name, such as Get\_Assigned\_Resources.
3. For Object, select **Assigned Resource**.
4. For Condition Requirements, select **All Conditions Are Met (AND)**.
5. Add the ServiceAppointmentId condition and set it to equal {!$Record.Id}.
6. For How Many Records to Store, select **All records**.
7. For How to Store Record Data, select **Choose fields and assign variables (advanced)**.
8. Under Select Variable to Store Assigned Resources, click **\+ New Resource** and configure the resource.
    1. For Resource Type, select **Variable**.
    2. Enter an API name, such as AssignedResourceRecords.
    3. For Data Type, select **Record**.
    4. Select **Allow multiple values (collection)**.
    5. For Object, select **AssignedResource**, and then click **Done**.
9. For Field, select **ServiceResourceId**.
10. Select **When no records are returned, set specified variables to null**, and then click **Done**.
11. Connect the Start element with the Get Records element.
12. For Schedule Path, select **Run Asynchronously**, and click **Done**.

Collect the user IDs associated with the assigned service resource records and add them as recipients to the email notification list.