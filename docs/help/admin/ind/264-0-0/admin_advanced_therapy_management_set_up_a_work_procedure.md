---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 804869006f47e92f5c43b092bfa38e075d54a09838648be1eb3c0ba4505dd587
title: Set Up a Work Procedure for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_a_work_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718e192f3344adb7ae02a1345d19d9b5f8fcc0d3e78b52bc60bd6a19e195aeb7
description: A work procedure stores information about an overall process, and can include several tasks, whose details are stored in work procedure steps. In Advanced Therapy Management, a work procedure can represent a particular kind of treatment or therapy, involving steps or tasks such as apheresis or infusion.
products:
  - Life Sciences
release: "264"
---
# Set Up a Work Procedure for Advanced Therapy Management

A work procedure stores information about an overall process, and can include several tasks, whose details are stored in work procedure steps. In Advanced Therapy Management, a work procedure can represent a particular kind of treatment or therapy, involving steps or tasks such as apheresis or infusion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118821e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118821e72 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118821e72 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure you create a care program for the therapy program.

1. From the App Launcher, find and select **Work Procedure**.
2. Click **New**.
3. Add the name of the work procedure in the Work Procedure Name field. For example, Cell and Gene Therapy.
4. Add a description.
5. For Reference Record, select the object associated with the work procedure. For example, the care program associated with cell and gene therapy.
6. For Lead Time Unit Type, select the default unit of measure used to calculate the lead time for each work procedure step, **Hours**, **Days**, or **Minutes**.
    
    The default lead time unit type is days.
    
    You can override this value by specifying the Lead Time Unit Type in a work procedure step.
7. For Associated Flow Orchestrator Name, enter healthcloud\_ato\_flows\_\_ATMOrchCnd.
    
    If you’re configuring a customized orchestration flow, add the customized flow’s API name here.
8. To activate the work procedure, select **Active**.
9. Save your changes.

#### See Also

- [_Salesforce Help_: Create a Care Program and Add Related Records](https://help.salesforce.com/s/articleView?id=ind.admin_programs_create_program.htm&release=264.0.0&type=5 "To create a care program, define the program and the relationships and activities within it. Also create a care program product and care program provider and other records as needed.")