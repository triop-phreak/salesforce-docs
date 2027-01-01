---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0e36686fef7fde99f427c832ecf2c359d73250c3bc2613f5770738c5e187a38
title: Set Up Operating Hours in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_oh.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_oh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385e5180b41cc4963b4cdea96fbc519315a8493e2ff815d739dfe27814f8563a
description: Operating hours represent the time slots during which appointments can be scheduled. For example, if a bank allows mortgage appointments at a branch only Monday through Wednesday, from 8 AM to 2 PM, create operating hours for the mortgage work type that reflect this requirement.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Operating Hours in Salesforce Scheduler

Operating hours represent the time slots during which appointments can be scheduled. For example, if a bank allows mortgage appointments at a branch only Monday through Wednesday, from 8 AM to 2 PM, create operating hours for the mortgage work type that reflect this requirement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Operating hours serve as the basis to identify the availability of a resource for a work type at a service territory. Define clear time slots for service territories, work types, and service territory members to obtain the right availability for an appointment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Scheduler automatically considers the daylight savings of the user’s timezone and shows the time slots accordingly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43623e72">Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43623e75">Operating Hours</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43623e78">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e72 ">Service Territory</td>

          <td data-label="Operating Hours" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e75 ">Required</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e78 ">The 1 Market St. branch operates during 6 AM to 6 PM, Monday through Friday.</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e72 ">Service Territory Member</td>

          <td data-label="Operating Hours" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e75 ">
            <p>Optional</p>
            <p style="margin-bottom:0;">If you don’t assign operating hours to a service territory member, it
              automatically uses its service territory’s operating hours.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e78 ">Sara is a banker (service resource) and her operating hours at the 1 Market St. branch
            are 8 AM to 5 PM, Monday through Friday.</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e72 ">Work Type</td>

          <td data-label="Operating Hours" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e75 ">
            <p>Optional</p>
            <p style="margin-bottom:0;">If you don't assign operating hours to a work type, it’s considered to
              be always available.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e78 ">Mortgage appointments at the 1 Market St. branch are allowed only Monday through
            Wednesday, from 8 AM to 2 PM.</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e72 ">Account</td>

          <td data-label="Operating Hours" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e75 ">
            <p>Optional</p>
            <p style="margin-bottom:0;">Applicable only if the Enforce Account’s Visiting Hours option is
              selected in the scheduling policy.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d43623e78 ">John, a customer, strictly takes morning appointments. Bankers’ scheduling time with
            John can’t have any evening slots.</td>

        </tr>
      </tbody>
    </table>

During appointment scheduling, availability of appointment time slots is determined based on an intersection of the time slots in operating hours of the service territory, service territory member, and work type. The availability of concurrent times slots (which is applicable only for service territory members) is also determined in the same fashion.

![Image showing an intersection of time slots defined at service territory, service territory member, and work type levels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_time_slot_availability.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example

Sara is a banker who mostly works in the 1 Market St. branch, but is occasionally assigned to appointments in a nearby branch at 101 Mission St. Her primary service territory is the 1 Market St. branch, and her secondary service territory is the 101 Mission St. branch.

Sara’s operating hours in the 1 Market St. branch are 8 AM to 5 PM, Monday through Friday. However, because Sara can only support the 101 Mission St. branch at specific times during Monday through Thursday, her operating hours in that territory are 10 AM to 3 PM, Monday through Thursday. Both branches operate during the same hours: 6 AM to 6 PM, Monday through Friday. To reflect these hours in Salesforce, her Salesforce admin does the following:

1. Create three sets of operating hours from the Operating Hours tab, adding time slots for each day:
    - 6 AM to 6 PM Monday - Friday
    - 8 AM to 5 PM Monday - Friday
    - 10 AM to 3 PM Monday - Thursday
2. Add the first set of operating hours to the 1 Market St. and 101 Mission St. service territories via the Operating Hours field.
3. Add the second set of operating hours to Sara’s service territory member record for the 1 Market St. service territory via the Operating Hours field.
4. Add the third set of operating hours to Sara’s service territory member record for the 101 Mission St. service territory via the Operating Hours field.

Salesforce Scheduler now displays the hours Sara is available to work at each branch, and displays time slots based on her availability and each branch’s operating hours.

1. **[Add the Operating Hours Component to Record Pages](https://help.salesforce.com/s/articleView?id=platform.ls_add_oh_page.htm&release=264.0.0&type=5)**  
    Add the Operating Hours component to the service territory, service territory member, and work type record pages.
2. **[Update the Default Operating Hours Sharing Setting](https://help.salesforce.com/s/articleView?id=platform.ls_update_sharing_settings_for_oh.htm&release=264.0.0&type=5)**  
    The sharing setting for operating hours is set to Private, by default. To access the operating hours, change the default sharing setting.
3. **[Create Operating Hours in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_oh_and_ts.htm&release=264.0.0&type=5)**  
    View, create, and modify operating hours and time slots on the Operating Hours tab in the Salesforce Scheduler Setup app. Or use the Operating Hours component on a work type, service territory, or service territory member record page.
4. **[Assign Operating Hours to Service Territories, Service Territory Members, and Work Types](https://help.salesforce.com/s/articleView?id=platform.ls_assign_oh.htm&release=264.0.0&type=5)**  
    Assign operating hours to a work type, service territory, or service territory member using the Operating Hours field on the respective record page.