---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 227826be913709dbbb13429ab38557f43c8ea76326f6bb16d3383c35f40499ef
title: Built-In Einstein Generative AI Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_built_in_generative_ai_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_built_in_generative_ai_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb7e6b751d307ab566832f3a1993d97173e2f3bebaa2c342624d531d2ce4ff73
description: Public Sector includes prompt templates and template-triggered flows for sample Einstein generative AI features. Depending on your use cases, you can embed them in your users’ workflows.
products:
  - Public Sector
release: "264"
---
# Built-In Einstein Generative AI Features

Public Sector includes prompt templates and template-triggered flows for sample Einstein generative AI features. Depending on your use cases, you can embed them in your users’ workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note These Generative AI features are limited to 100 related records: Board Version of Grant Application, Funding Award Summary, Program Benefits Summary, Notes Summary. For example, when the Einstein Notes Summary is started from an account record, it can consume up to 100 of the account's related records as grounding data.

Einstein generative AI features use data from different source objects in Salesforce as grounding data. Blank fields aren’t omitted from response generation and can result in incomplete outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:21.614100185528756%">
        <col style="width:35.15769944341373%">
        <col style="width:21.614100185528756%">
        <col style="width:21.614100185528756%">
      </colgroup>
      <tbody>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Einstein Generative AI Feature</strong>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Description</strong>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Built-In Components</strong>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Source Objects for Grounding Data</strong>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Application History Overview</p>
            <p style="margin-bottom:0;" dir="ltr">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Benefit Management</u></a></p>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Caseworkers can get an Einstein-generated overview of a benefit
            application’s history. They can see the key dates of submission, evaluation,
            eligibility determination, and recertification. They can find the application status
            and the outcome of the eligibility determination, and a brief outline of the
            assessments associated with the application. With these details, caseworkers can
            quickly decide on the next steps in processing the application or answer constituents’
            queries about their benefits. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Prompt Template: Create Application History Overview</p>
            <p style="margin-bottom:0;" dir="ltr">Template-Triggered Flow: Get Benefit Application Details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="psc_built_in_generative_ai_features__ul_cpt_ljs_2dc"><!-- --></a>
            <ul id="psc_built_in_generative_ai_features__ul_cpt_ljs_2dc">
              <li dir="ltr">Assessment</li>

              <li dir="ltr">Benefit Assignment</li>

              <li dir="ltr">Benefit Disbursement</li>

              <li dir="ltr">Individual Application</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Application Version Comparison</p>
            <p style="margin-bottom:0;" dir="ltr">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Benefit Management</u></a></p>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Caseworkers can get an Einstein-generated comparison of a constituent’s
            responses in two or more assessments for a revised benefit application. They can
            quickly identify the changes in the information provided by the constituent and
            evaluate the effect on the constituent’s benefit eligibility.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Prompt Template: Compare Application Versions</p>
            <p style="margin-bottom:0;" dir="ltr">Template-Triggered
              Flow: Get Assessment Differences for Individual Application</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="psc_built_in_generative_ai_features__ul_dpt_ljs_2dc"><!-- --></a>
            <ul id="psc_built_in_generative_ai_features__ul_dpt_ljs_2dc">
              <li dir="ltr">Individual Application</li>

              <li dir="ltr">Assessment</li>

              <li dir="ltr">Assessment Question</li>

              <li dir="ltr">Assessment Question Response</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Household Overview</p>
            <p style="margin-bottom:0;">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Benefit Management</u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Caseworkers can use Einstein to get a quick overview of a benefit applicant’s
            household. They can learn about each household member’s name, age, income, benefits,
            and relationship to the applicant.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Prompt Template: Create Household Overview</p>
            <p style="margin-bottom:0;" dir="ltr">Template-Triggered Flow:
              Get Household Details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="psc_built_in_generative_ai_features__ul_wsd_mkr_vdc"><!-- --></a>
            <ul id="psc_built_in_generative_ai_features__ul_wsd_mkr_vdc">
              <li>Benefit Assignment</li>

              <li>Benefit</li>

              <li>Contact</li>

              <li>Contact Contact Relationship</li>

              <li>Account Contact Relationship</li>

              <li>Party Income</li>

              <li>Person Account</li>

              <li>Program</li>

              <li>Program Enrollment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">License Compliance Summary</p>
            <p style="margin-bottom:0;" dir="ltr">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_licensingandpermitting.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Licensing and Permitting</u></a></p>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Compliance officers can get an Einstein-generated overview of a
            business’s licenses and permits. They can see the licenses and permits that are
            expired or expire soon, and the required licenses and permits that the business hasn’t
            yet applied for. They can also find any outstanding regulatory fees or regulatory code
            violations. Based on this information, they can make plans to ensure timely renewals
            and compliance.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Prompt Template: Summarize License Compliance</p>
            <p style="margin-bottom:0;" dir="ltr">Template-Triggered
              Flow: Get License Information</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="psc_built_in_generative_ai_features__ul_apt_ljs_2dc"><!-- --></a>
            <ul id="psc_built_in_generative_ai_features__ul_apt_ljs_2dc">
              <li dir="ltr">Business License</li>

              <li dir="ltr">Business Regulatory Authorization Type</li>

              <li dir="ltr">Business Type</li>

              <li dir="ltr">Regulatory Code Violation</li>

              <li dir="ltr">Regulatory Fee</li>

              <li dir="ltr">Regulatory Fee Item</li>

              <li dir="ltr">Regulatory Authorization Type</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Prior Violation Report</p>
            <p style="margin-bottom:0;" dir="ltr">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_inspection.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Inspections</u></a></p>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Compliance officers and inspectors can get an Einstein-generated
            overview of the previous inspection visits to a site. They can see a list of
            regulatory code violations and identify repeated occurrences. They can review the
            status of enforcement actions assigned to the business owner. With this information,
            compliance officers can decide the scope of a follow-up visit. Inspectors on a
            follow-up visit can start with the most severe violations.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Prompt Template: Compile Prior Violations</p>
            <p style="margin-bottom:0;" dir="ltr">Template-Triggered Flow:
              Get Visit Inspection History</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="psc_built_in_generative_ai_features__ul_bpt_ljs_2dc"><!-- --></a>
            <ul id="psc_built_in_generative_ai_features__ul_bpt_ljs_2dc">
              <li dir="ltr">Regulatory Code</li>

              <li dir="ltr">Regulatory Code Violation</li>

              <li dir="ltr">Violation Enforcement Action</li>

              <li dir="ltr">Visit</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Board Version of Grant Application</p>
            <p style="margin-bottom:0;">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_grantmaking.htm&amp;language=en_US" target="_blank"><u>Grantmaking</u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Grantmaking program officers can use Einstein to generate a board version of the application to provide their board members with it’s distilled version quickly.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template: Create Board Version Application</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Application Review</li>

              <li>Funding Opportunity</li>

              <li>Individual Application</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Funding Award Summary</p>
            <p style="margin-bottom:0;">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_grantmaking.htm&amp;language=en_US" target="_blank"><u>Grantmaking</u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Grantmaking program officers often use a funding award summary to determine the health of a specific grant. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template: Summarize Funding Award</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Funding Award</li>

              <li>Funding Award Requirement</li>

              <li>Funding Disbursement</li>

              <li>Funding Opportunity</li>

              <li>Indicator Performance Period</li>

              <li>Indicator Results</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Notes Summary</p>
            <p>Feature Areas:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Benefit Management</u></a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_case_proceedings.htm&amp;language=en_US" target="_blank"><u>Investigative Case Management</u></a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_case_management.htm&amp;language=en_US" target="_blank"><u>Social Program Management</u></a></li>

            </ul>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Case managers can use Einstein to quickly absorb information about constituents, participants, or grantees to provide them with the best service possible.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template: Summarize Notes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Interaction Summary</li>

              <li>Person Account</li>

              <li>Program</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Program Benefits Summary</p>
            <p style="margin-bottom:0;">Feature Area: <a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_case_management.htm&amp;language=en_US" target="_blank"><u>Social Program Management</u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Program managers can use Einstein to quickly draft a program and benefits summary that accurately describes the program progress to stakeholders.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template: Summarize Program and Benefits</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Benefit</li>

              <li>Program</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Before you deploy the built-in Einstein generative AI features for users, make sure that you set up the related Public Sector features and that the source objects have the required grounding data. Also, assign your users the required permissions to access the grounding data.