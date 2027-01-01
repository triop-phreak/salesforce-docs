---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaafd6eba2353e961d80585843c6b23ba65d5062c5485a645c76dbef3486c8e4
title: Reschedule an Outbound Appointment in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_modify_appointments_ls.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_modify_appointments_ls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6bc4ba6d0ab3a75ab2dc4e2ce2dad3d56370cc87a1391fe408c2431cffd6a57
description: You can reschedule a service appointment to change the appointment date and time or to add more service resources to the appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Reschedule an Outbound Appointment in Salesforce Scheduler

You can reschedule a service appointment to change the appointment date and time or to add more service resources to the appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20314e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20314e66 ">To run appointment flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20314e66 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20314e66 ">To create and modify appointments in Salesforce Scheduler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20314e66 ">
              <ul>
                <li>Read, Create, and Edit on service appointments</li>

                <li>Read on accounts, contacts, operating hours, service resources, service
                  territories, work types, and work type groups</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important Don't manually change the start time or end time of a scheduled service appointment. To reschedule an appointment, use the **Modify Service Appointment** quick action.

1. On the Service Appointments tab, click the service appointment that you want to reschedule.
2. On the record page, click the **Modify Service Appointment** quick action.
3. Select a new time slot. Under Manage Service Resources, add one or more service resources, if needed. Click **Next**.
4. Review your service appointment details, click **Next**, and then click **Finish**.

#### See Also

- [Set Up the Outbound Modify Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_modify_action.htm&release=264.0.0&type=5 "To give your users access to the Outbound Modify Appointment flow, add the Modify Service Appointment action to the service appointment page layout.")