---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cff1fe27cea77868b37f04af658a660de592a36d28c850c645e9466a724caa6
title: Learn How Program Plans Work with Pathways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_pathways_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8c3bcfe621ca3c6ba7e7c9c34762d8eb100ec93a5441faaea80714ba61903be
description: Understand how Pathways uses EDA Program Plan and Plan Requirement records.
products:
  - Nonprofit
  - Education
release: "264"
---
# Learn How Program Plans Work with Pathways

Understand how Pathways uses EDA Program Plan and Plan Requirement records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

To let support staff and students view Program Plans in Pathways, Student Success Hub uses two components: SSH Program Plan Highlights and SSH Program Plan Requirements Summary. These components require Program Plan and Plan Requirement records. Understanding how these EDA objects work with Pathways is critical.

- **[Understand the Structure of Program Plan and Plan Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_learn.htm&release=264.0.0&type=5)**  
    Let's go back to our student Stuart and look more closely at the requirements for an undergraduate degree in Economics. Here's how everything gets connected.
- **[Plan Requirement Hierarchies and Nesting](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_learn.htm&release=264.0.0&type=5)**  
    A Program Plan typically includes many Plan Requirements, such as general ed, elective, lower division, upper division, optional, and required. To keep things organized, Plan Requirements can be grouped hierarchically, with some Plan Requirements nested under parent Plan Requirements.
- **[Common Plan Requirement Combinations](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_learn.htm&release=264.0.0&type=5)**  
    Pathways is highly customizable. There are many combinations that you can make using different Plan Requirement options.
- **[Program Plan Requirement Summary Component Features](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_learn.htm&release=264.0.0&type=5)**  
    Learn what information the Program Plan Requirement Summary component shows to your users.
- **[Program Plan Requirements Summary Component Considerations](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_learn.htm&release=264.0.0&type=5)**  
    Before creating your Plan Requirements, keep these considerations in mind.

## Understand the Structure of Program Plan and Plan Requirements

Let's go back to our student Stuart and look more closely at the requirements for an undergraduate degree in Economics. Here's how everything gets connected.

![A conceptual drawing of how Pathways connects Program Plan and Plan Requirements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_program_plan_erd.png)

A Program Plan represents a specific offering for a degree or certification. To create a path for students to follow, a Program Plan uses Plan Requirements which can link to Courses. When a Program Enrollment is created for a student, the primary Program Plan associated with that Program is automatically linked to the Program Enrollment.

## Plan Requirement Hierarchies and Nesting

A Program Plan typically includes many Plan Requirements, such as general ed, elective, lower division, upper division, optional, and required. To keep things organized, Plan Requirements can be grouped hierarchically, with some Plan Requirements nested under parent Plan Requirements.

For example, maybe you want to group your Economics Major Requirements into three subgroups—Required Lower Level Coursework, Required Upper Level Coursework, and Required Upper Level Math.

In Pathways, every discrete requirement—regardless of where it sits in the hierarchy—is represented by a Plan Requirement record. Let's take a look at our Economics Major Requirements example more closely.

![On the left, a sample of Plan Requirements grouped hierarchically, and one the righto a conceptual diagram that shows the different types of requirements in different colors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_plan_req_hierarchies_nesting.png)

You can also think about these Plan Requirements by using a handy spreadsheet. Notice the values in the Plan Requirement Option column. They indicate the purpose of a particular Plan Requirement: umbrella, umbrella with optional children, required, and optional. We'll talk about those next.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:9.090909090909092%">
            <col style="width:56.81818181818181%">
            <col style="width:34.090909090909086%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e177">
                <p style="margin-bottom:0;">Level</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e183">
                <p style="margin-bottom:0;">Plan Requirements</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e189">
                <p style="margin-bottom:0;">Plan Requirement Option</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">1</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">Economics Major Requirements</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Umbrella</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">2</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;Required Lower Level
                  Coursework</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Umbrella</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">3</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;Survey of Calculus
                  1</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">3</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;Introduction to
                  Statistics</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">3</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;Principles of
                  Macroeconomics</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">3</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;Principles of
                  Microeconomics</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">2</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p>&nbsp;&nbsp;Required Upper Level
                  Coursework</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;Select from any 3000
                  or 4000 level course...</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Umbrella</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">2</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;Required Upper Level Math</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Umbrella</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">3</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;Required Upper Level
                  Math (UOC)</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Umbrella with optional children</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">4</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Statistics
                  for Business and Economics</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Optional</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e177 ">
                <p style="margin-bottom:0;">4</p>
              </td>

              <td data-label="Plan Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e183 ">
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Probability and
                  Statistics</p>
              </td>

              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e189 ">
                <p style="margin-bottom:0;">Optional</p>
              </td>

            </tr>
          </tbody>
        </table>

In Pathways, there are four ways to think about Plan Requirements. There are no special record types for these options. The distinction between these Plan Requirement options is determined by the Category field, whether or not it has child Plan Requirements, and if it has a linked Course.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e464">
                <p style="margin-bottom:0;">Plan Requirement Option</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e470">
                <p style="margin-bottom:0;">Description</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e476">
                <p style="margin-bottom:0;">Children</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e482">
                <p style="margin-bottom:0;">Category Field</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e488">
                <p style="margin-bottom:0;">Credits Specified</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e495">
                <p style="margin-bottom:0;">Has a Linked Course?</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e501">
                <p style="margin-bottom:0;">Valid in Which Levels?</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e464 ">
                <p style="margin-bottom:0;">Umbrella</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e470 ">
                <p style="margin-bottom:0;">A type of Plan Requirement that you can use to
                  either create groupings of requirements, at varying levels and
                  composed of different types of requirements; or represent a
                  standalone requirement with an open-ended structure, such as
                  electives that can be fulfilled in many different ways.</p>
              </td>

              <td data-label="Children" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e476 ">
                <p style="margin-bottom:0;">Allowed - but not mandatory</p>
              </td>

              <td data-label="Category Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e482 ">
                <p style="margin-bottom:0;">Null</p>
              </td>

              <td data-label="Credits Specified" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e488 ">
                <p style="margin-bottom:0;">Allowed - but not mandatory</p>
              </td>

              <td data-label="Has a Linked Course?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e495 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Valid in Which Levels?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e501 ">
                <p style="margin-bottom:0;">1 and 2</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e464 ">
                <p style="margin-bottom:0;">Umbrella with optional children</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e470 ">
                <p>A type of Plan Requirement that parents a
                  single level of children. Use it to create a grouping of Plan
                  Requirements, all of which have their Category set to
                  "Optional." It specifies the number of credits that fulfill the
                  requirement, by selecting from among the options listed.</p>
                <p style="margin-bottom:0;">This type of Plan Requirement doesn't display
                  in the Pathways component UI like other Plan Requirement options
                  do. It helps create the heading "Complete One" or "Complete #
                  Credits," but the Plan Requirement name itself doesn't display.
                  We recommend you include <em>UOC</em>
                  in the name of these Plan Requirements to help you identify them
                  more easily.</p>
              </td>

              <td data-label="Children" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e476 ">
                <p style="margin-bottom:0;">Yes - limited to exactly one level of
                  children</p>
              </td>

              <td data-label="Category Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e482 ">
                <p style="margin-bottom:0;">Null - with <strong>all</strong> children set to Optional</p>
              </td>

              <td data-label="Credits Specified" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e488 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Has a Linked Course?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e495 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Valid in Which Levels?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e501 ">
                <p style="margin-bottom:0;">2 and 3</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e464 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e470 ">
                <p style="margin-bottom:0;">A Plan Requirement that must be fulfilled by
                  completing its associated Course. It can be a standalone
                  requirement high in the hierarchy or it can be parented by an
                  umbrella Plan Requirement.</p>
              </td>

              <td data-label="Children" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e476 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Category Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e482 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

              <td data-label="Credits Specified" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e488 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Has a Linked Course?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e495 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Valid in Which Levels?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e501 ">
                <p style="margin-bottom:0;">2 and 3</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Plan Requirement Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e464 ">
                <p style="margin-bottom:0;">Optional</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e470 ">
                <p style="margin-bottom:0;">A Plan Requirement that can be fulfilled by
                  completing its associated Course. It only has other optional
                  sibling Plan Requirements, and together they are all parented by
                  an umbrella Plan Requirement.</p>
              </td>

              <td data-label="Children" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e476 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Category Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e482 ">
                <p style="margin-bottom:0;">Optional</p>
              </td>

              <td data-label="Credits Specified" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e488 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Has a Linked Course?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e495 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Valid in Which Levels?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e501 ">
                <p style="margin-bottom:0;">3 and 4</p>
              </td>

            </tr>
          </tbody>
        </table>

## Common Plan Requirement Combinations

Pathways is highly customizable. There are many combinations that you can make using different Plan Requirement options.

**Supported Base Combinations**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Keep in mind that these are the _base_ combinations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:100%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e752">
                <p style="margin-bottom:0;">Level and Option</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e752 ">
                <p>1 - Umbrella</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;2 - Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e752 ">
                <p>1 - Umbrella</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;2 - Umbrella</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e752 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;3 - Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e752 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella with optional
                  children</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;3 - Optional</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e752 ">
                <p>*1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;3 - Umbrella with
                  optional children</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 -
                  Optional</p>
              </td>

            </tr>
          </tbody>
        </table>

\* This combination allows four levels because the fourth level is an optional Plan Requirement. Only optional Plan Requirements can be used in level 4.

You can also combine supported combinations to create other combos. For example:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:100%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e854">Level and Option</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e854 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;3 - Required</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;3 - Umbrella with
                  optional children</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 -
                  Optional</p>
              </td>

            </tr>
          </tbody>
        </table>

Here's what this combination looks like.

![Component in the app showing a combination of umbrella, required, umbrella with optional children, and optional Plan Requirements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_supported_base_combos.png)

**Unsupported Base Combinations**

These combinations will cause errors and may prevent the component from displaying.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:66.66666666666666%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e918">
                <p style="margin-bottom:0;">Level and Option</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19711e924">
                <p style="margin-bottom:0;">Limitation Notes</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p style="margin-bottom:0;">1 - Required</p>
              </td>

              <td data-label="Limitation Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e924 ">
                <p style="margin-bottom:0;">You can't have a required Plan Requirement in
                  level 1. Required Plan Requirements must be nested under an
                  umbrella Plan Requirement.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p>1 - Umbrella with optional children</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;2 - Optional</p>
              </td>

              <td data-label="Limitation Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e924 ">
                <p style="margin-bottom:0;">You can't have an umbrella with optional
                  children in level 1. Optional Plan Requirements must be nested
                  under two levels of umbrellas (where level 1 is an umbrella and
                  level 2 is an umbrella with optional children).</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p>1 - Required</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;2 - Required/Optional</p>
              </td>

              <td data-label="Limitation Notes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19711e924 ">Required and optional Plan
                Requirements can't have child Plan Requirements.</td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella with optional
                  children</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;3 - Optional</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 -
                  Required/Optional</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Optional</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;2 - Required</p>
              </td>

              <td data-label="Limitation Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e924 ">
                <p style="margin-bottom:0;">You can't mix optional and required Plan
                  Requirements under an umbrella Plan Requirement. Create one
                  umbrella Plan Requirement for optional children and one Plan
                  Requirement for required Plan Requirements.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;3 - Umbrella</p>
              </td>

              <td data-label="Limitation Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e924 ">
                <p style="margin-bottom:0;">You can't have three or more levels of
                  standalone umbrella.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Level and Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e918 ">
                <p>1 - Umbrella</p>
                <p>&nbsp;&nbsp;2 - Umbrella</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;3 - Umbrella</p>
                <p style="margin-bottom:0;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 -
                  Required</p>
              </td>

              <td data-label="Limitation Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d19711e924 ">
                <p style="margin-bottom:0;">You can't nest more than three levels. The
                  only exception is for optional Plan Requirements. Try
                  restructuring to only use three levels.</p>
              </td>

            </tr>
          </tbody>
        </table>

Now that you understand nesting levels and combinations, you're probably thinking Pathways is a simple hierarchy of courses. But Pathways provides much more than that. Let's look at what else it can do.

## Program Plan Requirement Summary Component Features

Learn what information the Program Plan Requirement Summary component shows to your users.

Collapsible Sections

Level 1 and level 2 Plan Requirements that are umbrellas display as colored headers to help visually identify them. These levels are collapsible. When the component initially loads, sections are collapsed by default. You can't change the colors of these headers.

![Level 1 and Level 2 Plan Requirements, which are collapsible umbrellas with colored headings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_collapsible_sections.png)

Subheadings

Subheadings are provided for Plan Requirements that have children. These headings can be:

- **Complete All**—this header displays when all the children in an umbrella Plan Requirement are required Plan Requirements.
    
    ![A Complete All header that displays when all children in an umbrella Plan Requirement are required](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_subheadings_all.png)
- **Complete One**—this header displays when a Plan Requirement can be satisfied by one optional Plan Requirement. For example, a Plan Requirement (that's an umbrella with optional children) that specifies 8 Credit Hours, and has two nested optional Plan Requirements each worth 4 Credit Hours.
    
    ![A Complete One header that displays when a single optional Plan Requirement is required](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_subheadings_one.png)
- **Complete # Credit Hours**—this header displays when a Plan Requirement can be satisfied by some of its child Plan Requirements. For example, a Plan Requirement (that's an umbrella with optional children) that specifies 6 Credit Hours, and has nested Plan Requirements that total more than 6 Credit Hours.
    
    ![A Complete number of Credit Hours header that displays when some but not all children in an umbrella Plan Requirement are required](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_subheadings_credit.png)

Total Credit Hours

Credit hours are displayed in Pathways for:

- Plan Requirements (optional or required) with associated Courses that specify credits.
    
    ![A Plan Requirement showing credit hours per course](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_credit_req.png)
- Umbrella Plan Requirements that specify credits.
    
    ![A Plan Requirement showing total credit hours](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_credit_umbrella.png)
- The Program Plan displays credits based on its Total Required Credits field.
    
    ![A Program Plan showing total credit hours](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_credit_plan.png)

Sorting

You can't control how umbrella Plan Requirements are sorted. However, groups of required Plan Requirements and optional Plan Requirements sort alphabetically by the Course ID.

![A Program Plan showing required and optional Plan Requirements sorted alphabetically by Course ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_pathways_feature_credit_sorting.png)

## Program Plan Requirements Summary Component Considerations

Before creating your Plan Requirements, keep these considerations in mind.

- Each Program Plan must have an associated Account (Academic Program).
- Umbrella Plan Requirements can specify a Program Plan or a Parent Plan Requirement, but not both.
    
    - For Level 1 Plan Requirements, specify an associated Program Plan and leave the Parent Plan Requirement field blank.
    - For Level 2 and 3 umbrella Plan Requirements, specify a Parent Plan Requirement field blank.
- There's no limit to the number of required or optional Plan Requirements that you can nest under an umbrella Plan Requirement or an umbrella with optional children Plan Requirement.
- EDA and Pathways support Credit Hours out of the box. If your institution uses a unit of measurement for courses other than Credit Hours, such as Units, you can override the labels using Translation Workbench. First, override the EDA labels on the coordinating objects and fields. Then override the Pathways custom labels. For more information, see [Override Translations in Second-Generation Managed Packages and Unlocked Packages](https://help.salesforce.com/articleview?id=entering_translated_terms_in_packages.htm).
- EDA automatically assigns Program Plans to Program Enrollments when a Program Plan associated with a Program is marked as the primary plan. This default behavior is controlled by a TDTM trigger. We don't recommend disabling this trigger. However, if you need to disable the trigger, edit the Trigger Handler record with the Class name `PREN_ProgramPlan_TDT` and deselect the Active field.