---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff61c94ed6887c7aadb633eba50fc055925ba26fdbbb4d3a1fd365c0e0d2a39e
title: Understand the Intake Checklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_understand_the_intake_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_understand_the_intake_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 249c666a002eb0967e83565e4cf397ed0919d685e05325d7b4a5c98779ed4894
description: Make sure that intake coordinators collect the right information for each program that your organization manages by setting up the building blocks of your Intake Checklist. An Intake Checklist is a list of forms that enable intake coordinators to collect information efficiently. You can create the forms using flows, Flexcards, or Omniscripts. Intake checklists appear on the Intake Checklist tab of any corresponding application forms. The Intake Checklist uses the Form Overview component from Form Framework to display the forms to the intake coordinator in an organized structure.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Understand the Intake Checklist

Make sure that intake coordinators collect the right information for each program that your organization manages by setting up the building blocks of your Intake Checklist. An Intake Checklist is a list of forms that enable intake coordinators to collect information efficiently. You can create the forms using flows, Flexcards, or Omniscripts. Intake checklists appear on the Intake Checklist tab of any corresponding application forms. The Intake Checklist uses the Form Overview component from Form Framework to display the forms to the intake coordinator in an organized structure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

You can customize the Intake Checklist to collect the specific information required for each program. For example, you can set up a checklist for a food bank program that includes a proof of address form and a proof of income form.

Before you create the checklist, you must determine what information to collect for each program.

## Collect Information for a Program

To make collecting information easier for intake coordinators and applicants, categorize the information required to apply into forms. For example, consider an organization that offers a job readiness program. Before an applicant can submit their application to the program, they must complete a job skills assessment and provide these details:

- Demographic information
- Income level
- Job history

You can collect this information using four forms.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e89">Program</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e92">Required Forms</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e95">Action Plan Template</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d12612e89 ">Job Readiness</td>

            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e92 ">Demographic Information</td>

            <td data-label="Action Plan Template" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d12612e95 ">Job Readiness Intake Forms</td>

          </tr>
          <tr class="">
            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e92 ">Income Information</td>

          </tr>
          <tr class="">
            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e92 ">Job Experience</td>

          </tr>
          <tr class="">
            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e92 ">Job Skills Assessment</td>

          </tr>
        </tbody>
      </table>

Since these forms are required for every applicant into the program, you can group them into an action plan template that you can relate to the program. Doing so lets Salesforce know every applicant must complete all the forms in the action plan template during the intake process for the program.

## Collect Information for Multiple Programs

If your organization offers multiple programs, you can reuse forms across programs and group them into hierarchical action plan templates. Creating a hierarchy of action plan templates makes it easier to share forms across programs. Additionally, the hierarchy improves data consistency and requires you to perform less maintenance of your forms. For example, consider an organization that offers three programs:

- Job Readiness
- Housing Support
- Family Stability

Each program application requires multiple forms, and some of the forms are used across programs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e170">Program</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e173">Required Forms</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e170 ">Job Readiness</td>

            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e173 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

                <li>Job Experience</li>

                <li>Job Skills Assessment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e170 ">Housing Support</td>

            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e173 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

                <li>Housing History</li>

                <li>Housing Assessment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e170 ">Family Stability</td>

            <td data-label="Required Forms" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e173 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

                <li>Housing History</li>

                <li>Housing Assessment</li>

                <li>Family Support Score</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can reduce the number of forms that you maintain by grouping reused forms into action plan templates. In this example, instead of maintaining three separate Demographic Information forms, you can maintain one form and use it for all the programs.

To reuse forms across programs, you create a hierarchy of action plan templates. For example, consider these four action plan templates and their corresponding forms:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e273">Action Plan Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e276">Forms to Include</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e273 ">Universal Intake Forms</td>

            <td data-label="Forms to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e276 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e273 ">Job Intake Forms</td>

            <td data-label="Forms to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e276 ">
              <ul>
                <li>Job Experience</li>

                <li>Job Skills Assessment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e273 ">Housing Intake Forms</td>

            <td data-label="Forms to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e276 ">
              <ul>
                <li>Housing History</li>

                <li>Housing Assessment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e273 ">Family Intake Forms</td>

            <td data-label="Forms to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e276 ">Family Support Score</td>

          </tr>
        </tbody>
      </table>

You can organize the templates into the following hierarchical structure.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e364">Parent Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e367">Child Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e370">Grandchild Template</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent Template" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d12612e364 ">Universal Intake Forms</td>

            <td data-label="Child Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e367 ">Job Intake Forms</td>

            <td data-label="Grandchild Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e370 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Child Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e367 ">Housing Intake Forms</td>

            <td data-label="Grandchild Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e370 ">Family Intake Forms</td>

          </tr>
        </tbody>
      </table>

To create this hierarchy, you relate lower-level action plan templates to their parent templates. Then, when you relate a program to an action plan template, you select the lowest level applicable action plan template. If you follow this pattern, Salesforce uses the action plan template related directly to the program to collect the information specific to that program.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e417">Program</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e420">Action Plan Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12612e423">Forms Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e417 ">Job Readiness</td>

            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e420 ">Job Intake Forms</td>

            <td data-label="Forms Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e423 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

                <li>Job Experience</li>

                <li>Job Skills Assessment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e417 ">Housing Support</td>

            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e420 ">Housing Intake Forms</td>

            <td data-label="Forms Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e423 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

                <li>Housing History</li>

                <li>Housing Assessment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e417 ">Family Stability</td>

            <td data-label="Action Plan Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e420 ">Family Intake Forms</td>

            <td data-label="Forms Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d12612e423 ">
              <ul>
                <li>Demographic Information</li>

                <li>Income Information</li>

                <li>Housing History</li>

                <li>Housing Assessment</li>

                <li>Family Support Score</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

For the Family Stability program in the example, you can set the action plan template to Family Intake Forms. When an applicant starts an application that includes the Family Stability program, Salesforce automatically includes all the forms in the Family Intake Forms action plan template, Housing Intake Forms action plan template, and Universal Intake Forms action plan template, totaling five forms.

If the applicant was applying to both the Family Stability program and the Housing Support Program, the Intake Checklist would show the same five forms. This is because Salesforce reconciles duplicate action plan templates before creating the Intake Checklist with the Create Program Application flow, making sure that the intake coordinator has a complete list of forms without duplication.

## Viewing Forms on the Intake Checklist

When you start an application to multiple programs, the Create Program Application flow checks the action plan templates related to each program in the application, including any action plan templates linked by an action plan hierarchy. The flow then creates a complete list of deduplicated action plan templates and generates the forms required for each application. Lastly, the flow shows the forms on the Intake Checklist tab using the Form Overview component. Each action plan template represents a section in the checklist.

#### See Also

- [Flows](https://help.salesforce.com/s/articleView?id=sf.flow.htm&language=en_US)
- [FlexCards](https://help.salesforce.com/s/articleView?id=ind.omnistudio_flexcards.htm&language=en_US)
- [OmniScripts](https://help.salesforce.com/s/articleView?id=ind.omnistudio_omniscripts.htm&language=en_US)