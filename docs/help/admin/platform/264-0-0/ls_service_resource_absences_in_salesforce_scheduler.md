---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1720c471b304033bd7e14e384e380962ee93232258510d15e96cbf55d8446ad1
title: Service Resource Absences in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_service_resource_absences_in_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_service_resource_absences_in_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c14fc83716a7fb03a3e1f0c825d690d9f07dda073e0b536c4f628e7fc8a74c8
description: Use absences to specify time periods that a service resource is unavailable to attend service appointments for.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Service Resource Absences in Salesforce Scheduler

Use absences to specify time periods that a service resource is unavailable to attend service appointments for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Considerations for Absences in Salesforce Scheduler

Here are some things to keep in mind when you create absences.

- When an absence is created, the service appointments that have been scheduled for the absence period aren't deleted automatically. You must either manually reassign such appointments to other service resources or cancel the appointments.
- When you create a recurring absence, Salesforce Scheduler automatically creates an absence record for each instance. To edit recurring absences, you must edit individual absence records.
- When users book appointments using flows, Salesforce Scheduler doesn’t show the time slots for absence periods. However, your users can still manually create appointments for the absence periods. So we recommend that you disable the New button on the Service Appointment tab.

## Create Service Resource Absences in Salesforce Scheduler

To specify the absence period of a service resource, use the Absences related list on the service resource page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19059e140">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19059e140 ">To view resource absences:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19059e140 ">Read on service resources</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19059e140 ">To create and update resource absences:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19059e140 ">Read and edit on service resources</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19059e140 ">To add or edit picklist values:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19059e140 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Service Resources**.
2. Click a service resource record.
3. Click **Related**.
4. If you want to create a single absence, click **New**.
5. If you want to create multiple absences based on a pattern, click **New Recurring Absence**.
6. Select a type.
7. Enter start and end times.
8. If you’re creating a recurring absence, specify the recurrence pattern details.
9. If needed, enter an address.
10. Save your changes.