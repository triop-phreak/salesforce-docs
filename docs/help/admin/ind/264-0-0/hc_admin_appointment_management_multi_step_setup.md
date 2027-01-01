---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ff3a14b27dddfa99b01149df26e1ea0a79c196ccc16c9edee97e0583471cf7f
title: Set Up Multi-Step Scheduling for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_multi_step_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee3f34114afa7551a1fc655c56e06f26d11ea36346ecca518091285fdcd05b1b
description: Make it easier for schedulers to book a series of related appointments at once. Create templates that specify the types of appointments to book in a series, in the right order, and at the right time intervals. A prebuilt workflow walks schedulers through the steps to book each of the appointments and confirms the availability of appointment slots each step of the way. Schedulers can skip appointments in a series, cancel one or all of the appointments in a series, and act swiftly when notifications alert them to scheduling issues.
products:
  - Health
release: "264"
---
# Set Up Multi-Step Scheduling for Intelligent Appointment Management

Make it easier for schedulers to book a series of related appointments at once. Create templates that specify the types of appointments to book in a series, in the right order, and at the right time intervals. A prebuilt workflow walks schedulers through the steps to book each of the appointments and confirms the availability of appointment slots each step of the way. Schedulers can skip appointments in a series, cancel one or all of the appointments in a series, and act swiftly when notifications alert them to scheduling issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Set Up Page Layouts for Multi-Step Scheduling in Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_verify_fields.htm&release=264.0.0&type=5)**  
    Make sure the Work Procedure, Work Procedure Step, and Service Appointment Group page layouts include the fields and related list required by Intelligent Appointment Management.
- **[Create a Multi-Step Appointment Template for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_work_procedure_and_steps.htm&release=264.0.0&type=5)**  
    Your template includes a work procedure and work procedure steps. The work procedure stores information about an overall process that involves several appointments. In each work procedure, work procedure steps represent the related appointments.