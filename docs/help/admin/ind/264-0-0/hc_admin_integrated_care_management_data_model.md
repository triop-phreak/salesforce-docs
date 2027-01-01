---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6330fc18af25c6b75bc4779efdb09ac7c2cd5997430be17e451367164c7cb34
title: Integrated Care Management Data Model and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f821209a96851b7756fcad4318e0d4d1af555ee7d0b46d0117907c2ffc2062
description: Integrated Care Management uses an FHIR R4 and USCDI-aligned data model to store its data and make it interoperable.
products:
  - Health
release: "264"
---
# Integrated Care Management Data Model and Permissions

Integrated Care Management uses an FHIR R4 and USCDI-aligned data model to store its data and make it interoperable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Permissions

Users need the Care Plans Access permission set license to use Integrated Care Management.

## Care Plan

Here’s the set of objects used in instantiated care plans and the level of access your users need for them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e89">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e92">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e95">Required Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Care Barrier</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">A social determinant of health that’s recorded in a care plan. </td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Care Barrier Type</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">Represents the different possible types of social determinants of health.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Care Plan</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">The high-level record that represents a care plan.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Care Plan Detail</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">The junction that associates a care plan to its related records. Its primary use is to
              connect a care plan to the Health Condition (problem) that it addresses.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Case</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">The case record that a care plan is created against.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Health Condition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">A condition that a care plan is created to address. </td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Health Condition Detail</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">Additional details related to a condition, such as the condition's site and laterality
              on the patient’s body.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Goal Assignment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">A goal that a care plan is intended to achieve.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Goal Assignment Detail</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">The junction that connects a goal to its parent problem.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Action Plan</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">A group of related intervention tasks in a care plan. An action plan is attached to a
              problem, goal, or care plan.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Action Plan Item</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">A child record of an action plan representing each of its interventions. These records
              reference Task.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e89 ">Task</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e92 ">An intervention task in a care plan that’s meant to achieve a goal, resolve a problem,
              or act on a care plan.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Care Plan Templates

Here’s the set of objects you use to define the hierarchical structure of care plan templates and the level of access your users need for them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e448">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e451">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e454">Required Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e448 ">Care Plan Template</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e451 ">The template for the high-level care plan.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e454 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e448 ">Care Plan Template Problem</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e451 ">The template for problems attached to a care plan. These problems can be defined with
              or without goals. If the problem has no child goal, this template references a problem
              definition in the PGI library. If the problem has a child goal, this template references a
              problem goal definition junction.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e454 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e448 ">Care Plan Template Goal</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e451 ">The template for goals attached directly to a care plan. This template references a
              goal definition in the PGI library.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e454 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e448 ">Problem Goal Definition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e451 ">The junction that associates a parent problem to its child goal.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e454 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e448 ">Action Plan Template Assignment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e451 ">The junction that associates an action plan template to its associated goal, problem,
              or care plan.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e454 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Problem Goal Intervention Library

Here’s the set of objects that you use to define a PGI library for your users and the level of access users need for them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e592">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e595">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e598">Required Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e592 ">Problem Definition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e595 ">The definition record for a problem that’s instantiated by Integrated Care Management
              as a health condition record or a care barrier record.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e598 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e592 ">Goal Definition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e595 ">The definition record for a goal that’s instantiated by Integrated Care Management as
              a goal assignment record.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e598 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e592 ">Action Plan Template</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e595 ">The definition record for a set of intervention tasks that’s instantiated by
              Integrated Care Management as an action plan record with its associated action plan item and
              task records.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e598 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e592 ">Action Plan Template Item</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e595 ">A child record of an action plan template representing each of its interventions.
              These records are instantiated by Integrated Care Management as action plan item
              records.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e598 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Care Gaps

Here’s the set of objects that you use to define a care gap and the level of access your users need for them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e716">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e719">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d232815e722">Required Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e716 ">Care Gap</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e719 ">The record for gaps in patient care through a specified period.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e722 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e716 ">Clinical Measure</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e719 ">The record for a structured and computable definition of a health-related measure used
              for identifying care gaps.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e722 ">
              <ul>
                <li>Read</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e716 ">Clinical Measure Criteria</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e719 ">The record for a computable criteria of a health-related measure.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e722 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e716 ">Clinical Measure Criteria Group</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e719 ">The record for a group of computable criteria for a health-related measure.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e722 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e716 ">Care Gap Criteria Result</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e719 ">The record for the result of an evaluated criteria.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d232815e722 ">
              <ul>
                <li>Read</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

In addition to these objects, Integrated Care Management also uses the objects in the Discovery Framework data model to support assessments and recommendations.

#### See Also

- [_Industries Common Resources Developer Guide:_ Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm)