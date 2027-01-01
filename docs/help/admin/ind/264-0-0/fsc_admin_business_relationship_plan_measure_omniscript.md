---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b4d1c2ab15f8538e3333b9a3e54ba36406768d51b7ddffbd4fdb9074e1e9684
title: Measure Creation Omniscript Components for Account Plan Objectives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_measure_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_measure_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd71eb30f8f6db4c2e4daa72f429db5bcda6e3f56a4cba39ef5e0d07cef03d4c
description: Customize the Measure Creation Omniscript for account plan objectives to suit your business needs.
products:
  - Financial Services
release: "264"
---
# Measure Creation Omniscript Components for Account Plan Objectives

Customize the Measure Creation Omniscript for account plan objectives to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371835e66">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371835e69">Component Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371835e72">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371835e75">What It Calls</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveMeasureDelete</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Deletes the measure record associated with the Account Plan Objective.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveGetTasksDetails</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Retrieves the list of completed and overdue tasks associated with the Account
              Plan Objective.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">FSCAccountPlanObjectiveTaskEnhanceTransform,
              FSCAccountPlanObjectiveTasksExtract, FSCAccountPlanObjectiveTasksTransform</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanMeasureAndRelatedRecords</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Omniscript</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Gives a guided path for completing the Account Plan Objective Measure creation
              process.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">FSCAccountPlanRelatedListPills, FSCAccountPlanRelatedCases,
              FSCAccountPlanRelatedOpportunities, FSCAccountPlanFetchMeasure,
              FSCAccountPlanObjMeasFetchRelatedRecords, FSCAccountPlanObjMeasTransform,
              FSCAccountPlanUpsertMeasureRelatedRecords</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveMeasuresList</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the list of measures associated with the Account Plan Objective.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveOverdueTasks</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the details of the overdue tasks associated with action plans.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveTasksPieChart</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows a visual breakdown of the tasks associated with the Account Plan
              Objective record.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveTask</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the tasks details associated with the Account Plan Objective
              record.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">FSCAccountPlanObjectiveOverdueTasks,
              FSCAccountPlanObjectiveTasksPieChart</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanRelatedLegend</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the legend of available objects during the creation of Account Plan
              Objective Measure Relation records.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanRelatedListPills</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the records that are selected during the creation of the Account Plan
              Objective Measure Relation record.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">FSCAccountPlanRelatedLegend</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanRelatedCases</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the related case records associated with the Account Plan Objective
              Measure.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanRelatedOpportunities</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Shows the related opportunity records associated with the Account Plan
              Objective Measure.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveMeasure</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Flexcard</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">
              <p>Shows the measures associated with the Account Plan Objective.</p>
              <p style="margin-bottom:0;">Clone the
                Flexcard, rename the associated Omniscript, and update the Account Plan Objective
                page to use the cloned flexcard after activation.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">FSCAccountPlanObjectiveMeasuresList,
              FSCAccountPlanObjectiveMeasureExtract</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveMeasureExtract</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Retrieves the measures and details related to the Account Plan
              Objective.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanFetchMeasure</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Retrieves the details of the Account Plan Objective Measure record.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveTaskEnhanceTransform</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper transform action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Adds the overdue count to the Action Plan object. The overdue count represents
              the number of tasks that are overdue for each action plan.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveTasksExtract</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Extracts and organizes the details of the account plan objective tasks.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjectiveTasksTransform</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper transform action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Combines the ActionPlanItems list with the Tasks list to include additional
              details such as activity date and task status.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjMeasFetchRelatedRecords</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Retrieves the list of opportunities and cases associated with the account, as
              well as the records already associated with an Account Plan Objective
              Measure.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanObjMeasTransform</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper transform action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Creates a JSON of all related records for an Account Plan Objective Measure,
              including all cases and opportunities associated with the account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e66 ">FSCAccountPlanUpsertMeasureRelatedRecords</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e69 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e72 ">Updates an Account Plan Objective Measure record and inserts the related
              Account Plan Objective Measure Relation records.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d371835e75 ">None</td>

          </tr>
        </tbody>
      </table>

For quantitative objectives, create measures with calculation definitions and related records to calculate the objective’s current value. When relationship team members complete activity that satisfies the calculation definition’s criteria, the objective’s current value is updated. To let relationship managers choose calculation definitions, add a new input field in the FSCAccountPlanMeasureAndRelatedRecords Omniscript or use an [Apex class](https://help.salesforce.com/s/articleView?id=xcloud.os_populating_picklist_values_from_apex.htm&language=en_US) to display various calculation definitions as picklist values. Make sure not to pass the objective’s current value to the FSCAccountPlanUpsertMeasureRelatedRecords Data Mapper extract action if the field is selected.