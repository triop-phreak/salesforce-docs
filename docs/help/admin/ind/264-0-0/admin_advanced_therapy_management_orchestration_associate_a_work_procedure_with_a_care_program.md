---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7f2b808e2981f075f0653d60b52646a501316d8bd0e700021508b72010929d5
title: Associate a Work Procedure with a Care Program for Advanced Therapies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_associate_a_work_procedure_with_a_care_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_associate_a_work_procedure_with_a_care_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 876bb9ce26cd1b0c5ff5995c89bd30a6319741c8fddce5fc5c6c6675f3a734f3
description: To run the therapy orchestration flows, first link a work procedure record to an advanced therapy care program record.
products:
  - Life Sciences
release: "264"
---
# Associate a Work Procedure with a Care Program for Advanced Therapies

To run the therapy orchestration flows, first link a work procedure record to an advanced therapy care program record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39757e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39757e66 ">To edit work procedure records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39757e66 ">Use the Multi-Step Scheduling permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Procedure**.
2. Select the work procedure record for which you want to orchestrate an advanced therapy.
3. In the Reference Record field, select the care program the advanced therapy is part of.
4. Save your changes.

#### See Also

- [_Salesforce Help_: Set Up a Work Procedure for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_procedure.htm&release=264.0.0&type=5 "A work procedure stores information about an overall process, and can include several tasks, whose details are stored in work procedure steps. In Advanced Therapy Management, a work procedure can represent a particular kind of treatment or therapy, involving steps or tasks such as apheresis or infusion.")