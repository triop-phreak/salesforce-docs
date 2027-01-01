---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b28c499c081ebd5558076db9764b3a5785c2081d60eecf48dc9000f5341391fa
title: Set Field-Level Security for Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_update_portal_user_perms_appt.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_update_portal_user_perms_appt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c86e566a9a7240a3bf5db2b33a95c46b5fa674f57210c095cd19b698eb308822
description: Create a permission set that gives portal users read and edit access to the fields that they need to book appointments.
products:
  - Education
release: "264"
---
# Set Field-Level Security for Portal Users

Create a permission set that gives portal users read and edit access to the fields that they need to book appointments.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set field-level security access: | Education Cloud Full Access |

Before you begin, make sure that you [turn on Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_scheduler.htm&release=264.0.0&type=5 "Before you set up the appointment feature, turn on Salesforce Scheduler for Education Cloud.").

1. Create a custom permission set for portal users.
    
    See [Create a Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. In your new permission set, click **Object Settings**.
3. Click **Skill Requirements**.
4. Click **Edit** and select read access for Skill Level.
5. Save your changes.
6. Similarly, provide access to these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d164994e164">Object</th>
              <th class="slds-cell-wrap" scope="col" id="d164994e167">Field</th>
              <th class="slds-cell-wrap" scope="col" id="d164994e170">Access Type</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Account</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">Operating Hours</td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Assigned Resource</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">Required Resource</td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Edit</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Service Appointment</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">
                <ul>
                  <li>Address</li>

                  <li>Appointment Type</li>

                  <li>Arrival Window End Time</li>

                  <li>Arrival Window Start Time</li>

                  <li>Contact</li>

                </ul>

              </td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Edit</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Service Appointment</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">
                <ul>
                  <li>Actual End Time</li>

                  <li>Actual Start Time</li>

                </ul>

              </td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Service Resource Skill</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">
                <ul>
                  <li>Effective End Date</li>

                  <li>Skill Level</li>

                </ul>

              </td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Service Territory</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">Address</td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Service Territory Member</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">
                <ul>
                  <li>Effective End Date</li>

                  <li>Operating Hours</li>

                </ul>

              </td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Success Team</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">Resource Assignment Type</td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Work Type</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">
                <ul>
                  <li>Block Time After Appointment</li>

                  <li>Block Time After Unit</li>

                  <li>Block Time Before Appointment</li>

                  <li>Block Time Before Unit</li>

                  <li>Operating Hours</li>

                  <li>Timeframe End</li>

                  <li>Timeframe End Unit</li>

                  <li>Time Frame Start</li>

                  <li>Time Frame Start Unit</li>

                </ul>

              </td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d164994e164">Work Type Group</td>
              <td class="slds-cell-wrap" data-label="Field" headers="d164994e167">Additional Information</td>
              <td class="slds-cell-wrap" data-label="Access Type" headers="d164994e170">Read</td>
            </tr>
          </tbody></table>