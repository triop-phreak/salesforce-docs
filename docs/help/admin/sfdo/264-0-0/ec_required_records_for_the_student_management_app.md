---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a08e2e9740109a0acf483ec3fde3b14a1314f1e511760c7393455422aa2108
title: Required Records for the Student Management App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_required_records_for_the_student_management_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_required_records_for_the_student_management_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31a6e5f6c2caa113fe5a8ab359f2532ca993f1395f5f0d871ee8128b8a2638fb
description: To work as intended, Student Management requires certain records.
products:
  - Education
release: "264"
---
# Required Records for the Student Management App

To work as intended, Student Management requires certain records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73103e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73103e70 ">To create records used in Student Management:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73103e70 ">Education Cloud Full Access</td>

        </tr>
      </tbody>
    </table>

Ensure that you have records for these objects.

- Person Account
- Course
- Course Offering
- Course Offering Participant
- Course Offering Participant Result (if courses have outcomes)
- Academic Year
- Academic Term
- Academic Term Enrollment.
    
    Academic Term Enrollment records must be active and contain an enrollment date.