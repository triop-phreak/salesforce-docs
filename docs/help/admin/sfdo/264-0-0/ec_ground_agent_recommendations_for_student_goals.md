---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1633f0799496a43dc3315ea9e8f1978543629dabb7850e871802d00ab9976b8
title: Collect Data to Ground Agent Recommendations for Student Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_ground_agent_recommendations_for_student_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_ground_agent_recommendations_for_student_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c85c33eaaaa537d52fe9aec27e4a3ca00ebcdd9f0d6ffc0fee24d349cbb43d9b
description: "Collect student data using the EDU Cloud: Get Learner Details flow to ground agent recommendations, ensuring they are personalized and context-aware. More available information generally improves agent performance."
products:
  - Education
release: "264"
---
# Collect Data to Ground Agent Recommendations for Student Goals

Collect student data using the EDU Cloud: Get Learner Details flow to ground agent recommendations, ensuring they are personalized and context-aware. More available information generally improves agent performance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license.</td></tr></tbody></table>

This flow collects information to ensure the agent’s responses are relevant, data-driven, and context-aware.

 
| Data Type | Description |
| --- | --- |
| Person Traits | Unique student characteristics or attributes, such as Leader or Detail-Oriented. See [Create Person Traits.](https://help.salesforce.com/s/articleView?language=en_US&id=sfdo.ec_create_person_traits.htm) |
| Person Competencies | The student’s skills and proficiencies, such as Python or Public Speaking. See [Create Person Competencies](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_person_competencies.htm&language=en_US) |
| Person Affinities | Maps the student’s preferences and interests, such as Sustainability or Mobile App Development. See [Create Person Affinities](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_person_affinities.htm&language=en_US). |
| Involvement Groups | Empowers students to explore new interests and to hone their talents. See [Create Involvement Groups](https://help.salesforce.com/s/articleView?id=sfdo.ec_involvement_group_management.htm&language=en_US). |
| First-Generation Status | Flags first-generation students to tailor recommendations and support. |
| Academic Profile | Gets the program of study and GPA from the student’s active term enrollment and learner program. See [Learning Management](https://help.salesforce.com/s/articleView?id=sfdo.ec_learning_management.htm&language=en_US). |
| Assessments | Includes the student’s results from any submitted career or interest assessments for career and life goals. See [Career and Interest Assessment Library Management](https://help.salesforce.com/s/articleView?id=sfdo.ec_career_interest_assessment_library_management.htm&language=en_US). |

The flow collects this data and sends it to the agent’s prompt, grounding the Large Language Model (LLM) in student-specific context before generating recommendations.

You must customize this flow to match the specific data your institution values and collects.

- Add unique data, such as tracking student volunteer hours, mentorship program participation, or portfolio submissions in a custom entity.
- Streamline process flow steps to use only the data relevant to your institution.
- Modify flow logic to include data that meets certain criteria, such as club memberships where the student holds a leadership position.

## Set Up Flow for Student Goals

Clone and configure the EDU Cloud: Get Learner Details flow. This ensures the Student Goal Agent's recommendations are grounded in the data that matters most to your institution and your students.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102839e239">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102839e239 ">To set up Student Goals flow:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102839e239 ">Education Cloud Full Access permission set</td>

              </tr>
            </tbody>
          </table>

Before you begin, make sure that you configure involvement groups, Discovery Framework-based assessments, learner programs, and student details (affinities, competencies, and traits).

1. From Setup, in the Quick Find box, find and select **Flows**.
2. Find and select **EDU Cloud: Get Learner Details**.
3. Click **Save as New Flow**.
4. Enter a name and API name for the new flow.
5. Add, remove, or update flow elements to match your data.
6. Save and activate the flow.