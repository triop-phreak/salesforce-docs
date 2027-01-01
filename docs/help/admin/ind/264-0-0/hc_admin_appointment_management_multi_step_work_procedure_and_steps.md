---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b48b028bde3783cab2c02a42d777f6dcb4d363317f0631c309a870f70c63150
title: Create a Multi-Step Appointment Template for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_multi_step_work_procedure_and_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_work_procedure_and_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75e4846a29b014881002ca9c4861f9c16cfad13b2a3582aea5341e441a15911
description: Your template includes a work procedure and work procedure steps. The work procedure stores information about an overall process that involves several appointments. In each work procedure, work procedure steps represent the related appointments.
products:
  - Health
release: "264"
---
# Create a Multi-Step Appointment Template for Intelligent Appointment Management

Your template includes a work procedure and work procedure steps. The work procedure stores information about an overall process that involves several appointments. In each work procedure, work procedure steps represent the related appointments.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62039e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62039e69 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62039e69 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

For example, a work procedure for pre-surgical appointments has work procedure steps for checkups and tests. A work procedure for a vaccination series has work procedure steps for each dose of the vaccine. Each work procedure step corresponds to a visit type.

Before you create work procedures and work procedure steps, make sure the objects include the fields required for Intelligent Appointment Management. See [Set Up Page Layouts for Multi-Step Scheduling in Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_verify_fields.htm&release=264.0.0&type=5 "Make sure the Work Procedure, Work Procedure Step, and Service Appointment Group page layouts include the fields and related list required by Intelligent Appointment Management.").

## Create a Work Procedure

1. From the App Launcher, find and select **Work Procedures**.
2. Click **New**.
3. Add a name and description. For example, for pre-surgical appointments, enter a name such as Pre-Op Visits.
4. For Lead Time Unit Type, select the default unit of measure used to calculate the lead time for each work procedure step.
    
    You can override this value by specifying the Lead Time Unit Type in a work procedure step.
5. To activate the work procedure, select **Active**.
    
    The work procedure is available to schedulers after you activate it and when you select the Show-multi-step scheduling setting in the Healthcare Appointment Scheduler component. Instead of activating the work procedure immediately, you can wait until after you add steps to it. You can't use it until you have added steps.
6. Save your changes.

## Add Work Procedure Steps to a Work Procedure

1. In a work procedure, from the Work Procedure Steps related list, click **New**. Or from the App Launcher, find and select **Work Procedure Steps**, and then click **New**.
2. Select the work type associated with the work procedure step. You can also create a new work type here if you haven't already created a relevant one. For example, for a doctor’s visit before a surgery, select Pre-Op Checkup.
3. Enter a sequence number for the work procedure step. For example, for the appointments before a surgery, enter 1 for the surgical consultation, enter 2 for the checkup, and enter 3 for the lab work.
4. Select the work procedure associated with the work procedure step.
5. For Lead Time, enter the time required before the work procedure step can begin.
6. For Lead Time Unit Type, select the unit of measure used to calculate the lead time.
    
    If you leave this field blank, the Lead Time Unit Type specified in the work procedure is used.
7. Save your changes.
8. To add another step, click **New**.
    
    The number of steps associated with a work procedure affects performance. To get started, add a small number of steps. After you test your setup, add more steps. Intelligent Appointment Management can book up to 20 appointment slots in a series. If a work procedure has more than 20 steps, only the first 20 appointments in the series are booked.