---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f09b2cd18bc54236c4f66438c2759fba0bae0d8c76c2d76e20fd973789872984
title: Cancel an Inbound Appointment in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_cancel_inbound_appointment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_cancel_inbound_appointment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6673b8ed19e003273ae8a154d0a4aee34e8847e80e40897eafa159203459b106
description: Customers, partners, and prospects can cancel an appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Cancel an Inbound Appointment in Salesforce Scheduler

Customers, partners, and prospects can cancel an appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5728e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5728e66 ">To cancel appointments in Salesforce Scheduler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5728e66 ">
              <ul>
                <li>Edit on service appointments</li>

                <li>Edit on the Status, Status Category, and Cancellation Reason fields of service
                  appointments</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the **Service Appointments** tab, open the dropdown for the service appointment that you want to cancel, and then select **Cancel Service Appointment**.
    
    The Cancel Service Appointment dialog appears.
2. Confirm that the Cancellation Status is Canceled, enter a reason for the cancellation if necessary, and then click **Confirm Cancellation**.