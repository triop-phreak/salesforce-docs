---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e45cc79de05ae7bc7dd560cfbc70c85f7c0ed91d27984afbbd0344d714dfe41c
title: Create Job Application Records by Using an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_create_application_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_application_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c352a71cbaf795662ba53a554d21f6102b553a5eb30067178fa1d21c614e835
description: Design an Omniscript that creates an application form and an action plan that adds intake form sections to the application form.
products:
  - Public Sector
release: "264"
---
# Create Job Application Records by Using an Omniscript

Design an Omniscript that creates an application form and an action plan that adds intake form sections to the application form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Here's a sample outline for the Omniscript.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:27.549947423764458%">
        <col style="width:72.45005257623555%">
      </colgroup>
      <tbody>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Element</strong>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Description</strong>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Input: ContextID</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The record ID of the recruitment posting from where an applicant begins
            the application process.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Extract Action: RecruitmentGetApplicantAccountID</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Use the RecruitmentGetApplicantAccountID to get the ID of the
            applicant’s user account.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Set Values Action: SetUsageType</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Define an ApplicationUsageType element that has the value
            EmployeeRecruitment.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Post Action: CreateApplicationForm</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Create a Data Mapper that adds an application form record. In the
            application form record, set AccountId to the personAccountId from
            RecruitmentGetApplicantAccountID, and UsageType to ApplicationUsageType.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Extract Action: GetRecruitmentRequisitionId </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Create a Data Mapper that finds the recruitment posting with an ID that
            matches the ContextID. From the recruitment posting, get the
            RecruitmentRequisitionId.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Post Action: CreateApplicationFormRelation</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Create a Data Mapper that adds an application form relation record and links the
            application form and recruitment requisition through the record.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Extract Action: GetActionPlanTemplateId </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Create a Data Mapper that finds the recruitment requisition with an ID
            that matches the RecruitmentRequisitionId. From the recruitment requisition, get the
            ActionPlanTemplateId.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Extract Action: GetActionPlanTemplateVersionDetails</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Create a Data Mapper that finds the action plan template version with
            an ActionPlanTemplateId that matches the ActionPlanTemplateId from
            GetActionPlanTemplateId. From the action plan template version, get the Id and
            Name.</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Set Values Action: SetActionPlanProperties</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Define these elements.</p><a name="psc_recruitment_create_application_omniscript__ul_cct_2hr_vdc"><!-- --></a>
            <ul id="psc_recruitment_create_application_omniscript__ul_cct_2hr_vdc">
              <li dir="ltr">TypeOfActionPlan = Industries</li>

              <li dir="ltr">StateOfActionPlan = In Progress</li>

              <li dir="ltr">StartDateOfActionPlan = NOW(‘MM/dd/yyyy’)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Data Mapper Post Action: CreateActionPlan</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Create a Data Mapper that adds an action plan record. In the action plan
              record, set these fields.</p><a name="psc_recruitment_create_application_omniscript__ul_dct_2hr_vdc"><!-- --></a>
            <ul id="psc_recruitment_create_application_omniscript__ul_dct_2hr_vdc">
              <li dir="ltr">ActionPlanState = StateOfActionPlan</li>

              <li dir="ltr">ActionPlanTemplateVersionId = ActionPlanTemplateVersionId from
                GetActionPlanTemplateVersionDetails</li>

              <li dir="ltr">ActionPlanType = TypeOfActionPlan</li>

              <li dir="ltr">StartDate = StartDateOfActionPlan </li>

              <li dir="ltr">TargetId = DRId_ApplicationForm from CreateApplicationForm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Navigate Action: GoToApplicationForm</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Define these properties.</p><a name="psc_recruitment_create_application_omniscript__ul_ect_2hr_vdc"><!-- --></a>
            <ul id="psc_recruitment_create_application_omniscript__ul_ect_2hr_vdc">
              <li dir="ltr">Page Reference Type = Record</li>

              <li dir="ltr">Object API Name = ApplicationForm</li>

              <li dir="ltr">Record Action = Edit</li>

              <li dir="ltr">Record ID = %DRId_ApplicationForm%</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>