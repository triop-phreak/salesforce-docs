---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f56fa645b0532e17460a8aba0705a4f6ac52fe94de05799318c3c7a12f4233d4
title: Set Up Decision Matrices to Map an Application Form to an Assessment Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_set_up_decision_matrices_to_map_an_application_form_to_an_assessment_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_to_map_an_application_form_to_an_assessment_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9490e56eb50b76e7b2dc3f9851e6afd87df0742124846551d1344eb02fd426c
description: Set up a Decision matrix and then build an expression set to automate the process of mapping an Application Form to an Assessment Type based on the Application Form Product selected by the applicant.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices to Map an Application Form to an Assessment Type

Set up a Decision matrix and then build an expression set to automate the process of mapping an Application Form to an Assessment Type based on the Application Form Product selected by the applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170721e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170721e69 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170721e69 ">Rule Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170721e69 ">To use decision tables in Business Rules Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170721e69 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

Mapping of assessment type to application form can be useful if you created multiple assessments for multiple products. Add an OmniScript component for each assessment and make them visible on the Assessments tab based on the assessment type field value.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the app navigation menu, select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Matrix** and click **Next**.
5. For Name, enter Application Assessment Map, and for Type, select **Standard**.
6. Save your work.
7. On the record page for your new decision matrix, on the Related tab, click version 1 of the matrix.
8. Add columns to define your input and output data.
    
    The input data includes the product that you set up and the output data is the assessment type for each product. Here’s a sample decision matrix for mapping an application form to an assessment type:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Input Data</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Output Data</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>ApplicationType (Text)</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>AssessmentType (Text)</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Checkings Account</td><td class="slds-cell-wrap" style="vertical-align:top;">Checkings Account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Savings Account</td><td class="slds-cell-wrap" style="vertical-align:top;">Savings Account</td></tr></tbody></table>
9. Save and activate your decision matrix.

After you create the decision matrix, reference it from the Application Assessment Mapping expression set template. The flow with the label, Onboarding: Create Assessments, calls this expression set during the onboarding process to determine which assessment to attach to the applicant.