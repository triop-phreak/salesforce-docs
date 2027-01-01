---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f93c3c4d57298f3983b293e7a9e1f9cf9a514804d0c631f9272290e990ce7106
title: Set Up a Work Procedure Step for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_a_work_procedure_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_procedure_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38b245e20cf854b4edf55d07e8ddab4bb372de152bdbed703d9c92df0a1683c6
description: A work procedure step brings together information about a work type and a work procedure. A work procedure step is similar to a work type, but stores information about a step or task only in the context of a work procedure. Work procedure steps also store information about the sequence of steps in a work procedure and the time required before the work procedure step can begin.
products:
  - Life Sciences
release: "264"
---
# Set Up a Work Procedure Step for Advanced Therapy Management

A work procedure step brings together information about a work type and a work procedure. A work procedure step is similar to a work type, but stores information about a step or task only in the context of a work procedure. Work procedure steps also store information about the sequence of steps in a work procedure and the time required before the work procedure step can begin.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199074e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199074e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199074e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

In Advanced Therapy Management, a work procedure step refers to a work type associated with a work procedure, such as apheresis or infusion that’s part of a cell and gene therapy.

1. From the App Launcher, find and select **Work Procedure Steps**.
2. Click **New**.
3. Select the work type associated with the work procedure step. For example, Apheresis CGT for Cell and Gene Therapy.
4. Enter a sequence number for the work procedure step. For example, apheresis is 1, manufacturing is 2, and infusion is 3.
    
    If you don’t see Sequence Number on the Work Procedure Steps record, go to the object management settings for Work Procedure Step. Select Page Layouts, and then select Work Procedure Step Layout. Drag and drop the Sequence Number field on an editable part of the page.
5. Select the work procedure associated with the work procedure step.
6. For Lead Time, enter the time required before the work procedure step can begin.
7. For Lead Time Unit Type, select the unit of measure used to calculate the lead time.
    
    If you leave this field blank, the Lead Time Unit Type specified in the work procedure is used.
8. Save your changes.

Repeat the process for each step (work type) in a work procedure.