---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b014881a01f3a160283150a99f83809038db2cd23bcf37b2cf8aaba07d087b58
title: Understand Eligibility Criteria for Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_understanding_eligibility_criteria_for_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_understanding_eligibility_criteria_for_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7d4aa02a23ee9f7f9d99410ab3add99815b49479a24e830ceb264a03495969b
description: Eligibility criteria define who can enroll in a program and receive benefits. Set up criteria for each program to help intake coordinators efficiently check an applicant’s status during the intake process. For example, criteria can include age ranges and ZIP codes.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Understand Eligibility Criteria for Programs

Eligibility criteria define who can enroll in a program and receive benefits. Set up criteria for each program to help intake coordinators efficiently check an applicant’s status during the intake process. For example, criteria can include age ranges and ZIP codes.

You can share eligibility criteria across programs with different requirements. For example, the minimum age can be 18 for one program and 25 for another. Use Business Rules Engine to set up eligibility criteria.

## Business Rules Engine and Program Eligibility

To set up eligibility criteria for a program in Business Rules Engine:

- Create a field to represent each eligibility criteria on the program recommendation rule object.
- Create a program recommendation rule record for each of your programs to specify the acceptable values for each criteria.
- Create a decision table that the Evaluate Participant Eligibility for Program flow can use to automate checking these rules.
- Optionally, introduce expression sets to add further complexity to your rules.

For more information, see [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US) and [Specify Eligibility Criteria for Programs](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_specify_eligibility_criteria_for_programs.htm&release=264.0.0&type=5 "In Program Management, create eligibility criteria that are unique to each program, and check a participant’s eligibility against their participant record on an application. Intake coordinators can see a participant’s status, which helps them make faster decisions and prevent non-compliant enrollments.").

Salesforce includes two out-of-the-box templates to help you get started.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1723e80">Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1723e83">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e80 ">Program Eligibility decision table</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e83 ">
              <p>A decision table that includes three eligibility criteria:</p>
              <ul>
                <li>
                  <p>Minimum age</p>
                </li>

                <li>
                  <p>Maximum age</p>
                </li>

                <li>
                  <p>Country</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">You can create your own decision tables from this template and modify the
                criteria to suit your needs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e80 ">Program Eligibility expression set</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e83 ">
              <p>An expression set that calculates age and uses a decision table to determine
                eligibility.</p>
              <p style="margin-bottom:0;">You can create your own expression sets from this template to design sequential
                rules with a no-code, drag-and-drop visual builder.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Eligibility Criteria and Decision Tables

Programs that share criteria but require different values can share a decision table.

Programs with different eligibility criteria require separate decision tables.

The more consistent your criteria across programs, the fewer decision tables you must create and maintain. For example, consider an organization with three programs that have these eligibility criteria.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1723e166">Program</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1723e169">Criteria</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e166 ">Job Readiness</td>

            <td data-label="Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e169 ">
              <ul>
                <li>Minimum age: 18</li>

                <li>Maximum age: 65</li>

                <li>Income: Less than $40,000</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e166 ">Housing Support</td>

            <td data-label="Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e169 ">
              <ul>
                <li>Minimum age: 25</li>

                <li>Maximum age: 65</li>

                <li>Income: Less than $50,000</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e166 ">Family Stability</td>

            <td data-label="Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d1723e169 ">
              <ul>
                <li>Minimum age: 18</li>

                <li>Maximum age: 65</li>

                <li>Income: Less than $40,000</li>

                <li>Household members: More than 4</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The Job Readiness and Housing Support programs share three criteria with different acceptable values. Therefore, they can share a decision table. Because the Family Stability program includes the Household Members criteria, that program requires its own decision table.