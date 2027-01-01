---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaf03cb7acdc0e8042b4180e8990ed2887b6f7d2f5b00f029dc0ce4284235391
title: Set Up Decision Matrices and Build an Expression Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_set_up_decision_matrices_and_build_an_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_and_build_an_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff689a9841714f597dad64feeecc159fe530c52a9d3bd2f33ff101b0634a582b
description: Use the Business Rules Engine to apply advanced logic and automate the decision-making process when onboarding an applicant.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices and Build an Expression Set

Use the Business Rules Engine to apply advanced logic and automate the decision-making process when onboarding an applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130344e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130344e66 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130344e66 ">Rule Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130344e66 ">To use decision tables in Business Rules Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130344e66 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

Decision matrices and expression sets are key components in the Business Rules Engine. Decision matrices are lookup tables that contain user-defined input and output columns. The engine takes in inputs and then looks up the appropriate outputs. When an expression set calls a decision matrix, the engine locates the table row that matches the input values and returns the output value for that row.

When you enable the Sample Onboarding Application Template setting, you can access two prebuilt expression set templates. These templates are designed to automate decision-making processes when onboarding an applicant using the sample onboarding app.

- Application Assessment Mapping: This template maps an application form to an assessment based on the value of the application form product.
- Evaluate Party Profile Risk: This template determines the risk category for a party profile record based on the values of the Employment Industry, Employment Type, and Fund Source fields.

- **[Set Up Decision Matrices to Map an Application Form to an Assessment Type](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_to_map_an_application_form_to_an_assessment_type.htm&release=264.0.0&type=5)**  
    Set up a Decision matrix and then build an expression set to automate the process of mapping an Application Form to an Assessment Type based on the Application Form Product selected by the applicant.
- **[Set Up Decision Matrices to Determine the Risk Category for a Party Profile Onboarding](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_to_determine_the_risk_category_for_a_party_profile.htm&release=264.0.0&type=5)**  
    Set up a Decision Matrix and then build an expression set to automate the calculation of a risk category for a Party Profile record.