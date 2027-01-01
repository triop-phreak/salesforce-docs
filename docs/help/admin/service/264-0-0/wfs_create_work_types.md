---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 538027a8b9d9ec91bd025bddbff5a43972593097572d577296ea63d954a408c9
title: Create Work Types in Salesforce Go
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_work_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_work_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8b09d8d868b5a95073f85b874aa8e01471ca09e3b8929f8af988c63c6f4d907
description: Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Work Types in Salesforce Go

Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24186e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24186e64 ">To create work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24186e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

A work type is a template for a kind of appointment. A work type sets how long the appointment takes, which scheduling methods apply, the linked scheduling objects, the required skills, and so on.

1. From Salesforce Go, search for and select **Workforce Scheduling Data & Permissions**.
2. Next to Create Work Types, click **Manage** and then **New Work Type**.
3. Enter the details that identify the work type.
    
    - Name: the name that users select while scheduling.
    - Description: what this kind of work covers.
    - Estimated Duration and Duration Type: how long the appointment takes, in minutes or hours.
    - Scheduling Method: specify whether the work type applies to on-site scheduling, field scheduling, or both types of scheduling. The selected scheduling methods control what scheduling options are displayed to users when they schedule a new appointment. For example, if you select both, then when scheduling an appointment, a user can select either on-site or field.
    - Scheduling Object: the object that users create and manage when they book this type of appointment. For example, Visit, Interaction, or Service Appointment. If these objects don't appear in the picklist, see [Add Schedulable Object Picklist Values](https://help.salesforce.com/s/articleView?id=service.wfs_add_schedulable_object_values.htm&release=264.0.0&type=5 "Add the objects that Workforce Scheduling creates for on-site and field appointments to the schedulable object picklists on the Work Type object."). The scheduling object defines which objects Workforce Scheduling creates when a user schedules an appointment. For example, if you select **Visit** for the field scheduling method and a user schedules a new field appointment from a case, Workforce Scheduling creates a visit record. It also creates the underlying service appointment and parent work order automatically and associates them with the visit.
    - Allow walk-ins: Add support for walk-in customers that your greeters can manage using lobby management.
    - Allow group appointments: Schedule appointments for which multiple people can enroll.
    - Attendee Limit: For group appointments, enter the maximum number of attendees up to 50.
    - Required Skills: Assign work to the right resources by selecting the necessary skills. If required, define new skills.
4. Save your work type.