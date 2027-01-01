---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 672112b6e0e1780fd8c8af7caa2c6a7e00c83517890a4dcfdb93acfeb33a0b93
title: "Determine Service Resource Availability by Work Type Groups: Example"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_examples_restrict_availability_based_on_work_type_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_examples_restrict_availability_based_on_work_type_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7036b0e31b22796a8d5a7a2a2a62e631016652ee532ad5979c20e57db276fc0d
description: Learn how Salesforce Scheduler populates time slots when you use the Operating Hours for Service Territory Members for Work Type Groups preference.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Determine Service Resource Availability by Work Type Groups: Example

Learn how Salesforce Scheduler populates time slots when you use the Operating Hours for Service Territory Members for Work Type Groups preference.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ryan is a banker who specializes in Investment Banking, Business Banking, and General Banking. He works from the Market Street branch, which is open from 9:00 AM to 5:00 PM from Monday to Friday. Each appointment is for 60 minutes.

The Appointment Start Time Interval is 60 minutes, and Block Time Before Appointment and Block Time After Appointment are set to 0.

Here are his work hours for appointment topics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38522e75">Day</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38522e78">Time</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38522e81">Appointment Topics</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Day" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e75 ">Monday</td>

          <td data-label="Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e78 ">10:00 AM to 12:00 PM</td>

          <td data-label="Appointment Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e81 ">
            <ul>
              <li>Business Banking</li>

              <li>General Banking</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Day" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e75 ">Monday</td>

          <td data-label="Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e78 ">1:00 PM to 3:00 PM</td>

          <td data-label="Appointment Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e81 ">
            <ul>
              <li>General Banking</li>

              <li>Investment Banking</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Day" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e75 ">Tuesday</td>

          <td data-label="Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e78 ">10:00 AM to 4:00 PM</td>

          <td data-label="Appointment Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e81 ">
            <ul>
              <li>Business Banking</li>

              <li>Investment Banking</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Day" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e75 ">Wednesday</td>

          <td data-label="Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e78 ">9:00 AM to 5:00 PM</td>

          <td data-label="Appointment Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e81 ">All appointment topics</td>

        </tr>
        <tr class="">
          <td data-label="Day" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e75 ">Thursday</td>

          <td data-label="Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e78 ">9:00 AM to 5:00 PM</td>

          <td data-label="Appointment Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e81 ">General Banking</td>

        </tr>
        <tr class="">
          <td data-label="Day" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e75 ">Friday</td>

          <td data-label="Time" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e78 ">No Appointments</td>

          <td data-label="Appointment Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d38522e81 ">No Appointments</td>

        </tr>
      </tbody>
    </table> ![Operating hours for Ryan’s service territory member record for the Market Street branch.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_examples_restrict_availability_based_on_work_type_groups.png)

Let’s take a closer look at some work hours.

- As Ryan accepts Business Banking and General Banking appointments from 10:00 AM to 12:00 PM on Monday, we select both Business Banking and General Banking in the work type group column.
- As Ryan accepts all types of appointments on Wednesday from 9:00 AM to 5:00 PM, we don’t select any work type group.
- As Ryan doesn’t accept any appointments on Friday, we don’t create any work hours for Friday.

Here are the time slots that appear when a customer books an appointment with Ryan for Business Banking.

![The Select Service Appointment Time screen with the time slots for Business Banking.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_examples_restrict_availability_based_on_work_type_groups_1.png)

Here are the time slots that appear when a customer books an appointment with Ryan for General Banking.

![The Select Service Appointment Time screen with the time slots for General Banking.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_examples_restrict_availability_based_on_work_type_groups_2.png)

Here are the time slots that appear when a customer books an appointment with Ryan for Investment Banking.

![The Select Service Appointment Time screen with the time slots for Investment Banking.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_examples_restrict_availability_based_on_work_type_groups_3.png)