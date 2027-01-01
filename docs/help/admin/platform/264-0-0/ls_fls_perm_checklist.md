---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f7afd8ecfaf918a1566a7a2bc9a4aa2636447f16aebda5defb4bda803da0e27
title: Field-Level Security (FLS) Permissions Checklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_fls_perm_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_fls_perm_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 845c73b33830888f37c13cac6519b1dee681f954da4bc567203e1a19e5ebd5a9
description: With field-level security (FLS) settings, you can restrict your users’ access to view and edit specific fields. You can also use FLS settings to provide access to fields that are required to create and modify appointments. If you face FLS permission errors, ensure that users have the necessary field-level permissions.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Field-Level Security (FLS) Permissions Checklist

With field-level security (FLS) settings, you can restrict your users’ access to view and edit specific fields. You can also use FLS settings to provide access to fields that are required to create and modify appointments. If you face FLS permission errors, ensure that users have the necessary field-level permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d40761e73">Object</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d40761e76">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40761e79">Outbound</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40761e82">Authenticated User</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40761e85">Guest</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40761e91">Required Permissions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40761e94">Required Permissions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40761e97">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40761e73 ">Service Territory</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Active</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Address</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e73 ">Service Resource</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Active</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40761e73 ">Work Type Group</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Active</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Additional Information</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d40761e73 ">Work Type</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Block Time After Appointment</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Block Time After Unit</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Block Time Before Appointment</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Block Time Before Unit</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Operating Hours</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Timeframe End</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Time Frame End Unit</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Timeframe Start</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Time Frame Start Unit</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e73 ">Time Slot</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Maximum Appointments</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e73 ">Skill Requirement</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Skill Level</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40761e73 ">Service Resource Skill</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">End Date</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Skill Level</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d40761e73 ">Service Territory Member</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">End Date</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Operating Hours</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Role</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read (For Multi-resource Scheduling) </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read (For Multi-resource Scheduling) </td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Service Territory</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read, Edit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read, Edit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d40761e73 ">Assigned Resource</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Required Resource</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Primary Resource (For Multi-resource Scheduling) </td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="18" style="vertical-align:top;" headers="d40761e73 ">Service Appointment</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Additional Information</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Address</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Anonymous Booking</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Appointment Type</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Comment</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Contact</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Description</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read*</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Email</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read*</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Phone</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read*</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Scheduled End</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Scheduled Start</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Service Territory</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Status Category</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read*</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Subject</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read*</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Work Type</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read*</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Status Category</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Arrival Window Start</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Arrival Window End</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d40761e73 ">Shift (Only required when Shifts are used to determine available
              service resource)</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Service Resource</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Service Territory</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Work Type</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e76 ">Work Type Group</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e79 d40761e91 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e82 d40761e94 ">Read</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40761e85 d40761e97 ">Read</td>

          </tr>
        </tbody>
      </table>

\*You don't require these field permissions to schedule appointments. But if you revoke these permissions, it can lead to loss of information. You can edit service appointments only if these permissions are available.

#### See Also

- [Checklist to Troubleshoot Flow Screens in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_functional_checklist_to_troubleshoot_flow_screens.htm&release=264.0.0&type=5 "Salesforce Scheduler uses various settings, policies, and filters to show records on flow screens. When users don't see records on flow screens, troubleshoot using these steps. Before you troubleshoot, check data permissions and field-level permissions to confirm that users have the necessary access.")