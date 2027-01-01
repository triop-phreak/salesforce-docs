---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ed1c003e60e338870a5e48d3c29226132939ae4fd981ced60fc3623ddca526f
title: Field-Level Access for Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_patient_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b70e3679922a1318a95d7e2dd4eca28450abc6ae7eb74566c8d2c156336e252
description: Enable the field level access for these fields when you set up the permissions for your patients.
products:
  - Health
release: "264"
---
# Field-Level Access for Patients

Enable the field level access for these fields when you set up the permissions for your patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
              license
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100509e63">Object Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100509e66">Object Access</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100509e69">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100509e72">Field Level Access Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e63 ">Account</td>

          <td data-label="Object Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Account Name</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d100509e63 ">Service Appointments</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Service Appointment ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Status</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Scheduled Start</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Scheduled End</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Earliest Start Permitted</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Due Date</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Actual Start</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Actual End</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Subject</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Account ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Parent Record ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Work Type ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Address</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Is Bundle Member</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Is Bundle</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Related Bundle ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e63 ">Work Types</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Work Type ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Work Type Name</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d100509e63 ">Service Resources</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Service Resource ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Name</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Mobile Phone</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Phone</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Resource Type</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Related Record ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e63 ">Assigned Resources</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Assigned Resource ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Service Resource ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d100509e63 ">Users</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">User ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Account ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Medium Photo URL</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Mobile Phone</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Phone</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d100509e63 ">Clinical Service Request Details</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Clinical Service Request Detail ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Name</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Clinical Service Request ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Detail Record ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e63 ">Clinical Service Requests</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Clinical Service Request ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Patient ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d100509e63 ">Party Appointment Requests</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d100509e66 ">Create</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Party Appointment Request ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Start Date Time</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">End Date Time</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Service Context ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Status Reason</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Related Request ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Party ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Request Type</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Appointment Reference ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Usage Type</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Status Reason Type</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read/Edit</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d100509e63 ">Care Service Visits</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Care Service Visit ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Visit ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Account ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Auto Verified Visit Start Date Time</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Auto Verified Visit End Date Time</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Manually Verified Visit Start Date Time</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Manually Verified Visit End Date Time</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Related Visit ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d100509e63 ">Service Resource Skills</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Service Resource ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Effective Start Date</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Effective End Date</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Skill ID</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e63 ">Skills</td>

          <td data-label="Object Access" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100509e66 ">View All</td>

          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Master Label</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e69 ">Type</td>

          <td data-label="Field Level Access Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100509e72 ">Read</td>

        </tr>
      </tbody>
    </table>