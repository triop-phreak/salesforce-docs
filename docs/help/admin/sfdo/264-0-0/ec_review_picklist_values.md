---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a2d84f8cd10e1e80ed22a716373985756beb35bec5de7431d04f4ca164e9bdc
title: Review Picklist Values for Education Cloud Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_review_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_review_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a40f511de5875e933ad767bd1647fb8c40aaeac354b464f4f1f7bad6675fea56
description: To function properly and give your users a consistent experience, Education Cloud requires picklist values on certain fields.
products:
  - Education
release: "264"
---
# Review Picklist Values for Education Cloud Fields

To function properly and give your users a consistent experience, Education Cloud requires picklist values on certain fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

## Review Academic Level Picklist Values

Use picklist values that work best for your institution. Some common values are included with Education Cloud, but you can add or remove values as needed for your institution.

Review the picklist values for the Academic Level field on these objects:

- Learning
- Learning Course
- Learning Program
- Learning Achievement
- Learner Profile

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important Enter the same values consistently for these objects, as the values appear in several places within the learner portal.

## Review Application Category Picklist Values

Review the picklist values for the Application Category field on the Preliminary Application Reference and Individual Application objects.

Use picklist values that work best for your institution. Some common values are included with Education Cloud, but you can add or remove values as needed for your institution.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important Enter the same values consistently for these objects, as they are used by student application records to properly set the final decision dates.

## Fields With Uneditable Picklists

Some objects have picklist fields that you can't view or modify the picklist values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40628e170">Object</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40628e172">Fields</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Application Timeline</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Type</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Course Offering Participant Result</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Participant Result Status</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Employee</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Worker Type</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Learning</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Type</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Location</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Timezone</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Person Disability</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">
                <ul>
                  <li>
                    <p>Status</p>
                  </li>
                  <li>
                    <p>Verified By</p>
                  </li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Person Education</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">
                <ul>
                  <li>
                    <p>Status</p>
                  </li>
                  <li>
                    <p>Verification Status</p>
                  </li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Preliminary Application Reference</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Application Type</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Program</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Usage Type</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Service Territory Member</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Territory Type</td>
            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e170 ">Work Type Group</td>
              <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d40628e172 ">Group Type</td>
            </tr>
          </tbody>
        </table>

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleview?id=platform.updating_picklists.htm&type=5)

## Review Participation Status Picklist Values

Review the picklist values for the Participation Status field on the Course Offering Participant object.

The Participation Status field is a dynamic picklist, which means that you create the values. For course registration, degree planning, and GPA calculation to work as designed, use these values. For reference, the table includes the corresponding API values that are used in each feature.

 
| Picklist Value | API Mapping |
| --- | --- |
| Audit | ENROLLED |
| Completed | COMPLETED |
| Declined Waitlist | OTHER |
| Dropped | DROPPED |
| Enrolled | ENROLLED |
| Facilitating | OTHER |
| Failed | COMPLETED |
| In Cart | IN\_CART |
| On Hold | IN\_CART |
| Transfer Credit | COMPLETED |
| Waitlisted | WAITLISTED |
| Withdrew | WITHDREW |

See Also:

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleview?id=platform.updating_picklists.htm&type=5)
- [Set Up Course Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_registration.htm&release=264.0.0&type=5 "To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.")
- [Org Setup for Intelligent Degree Planner](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_org_for_intelligent_degree_planner.htm&release=264.0.0&type=5 "To give your learners the best intelligent degree planning experience, consider the planner’s behavior when modeling your data, create a learner pathway global action, and configure sharing to suit the planner. You can also create learner pathway templates, or you can let your learners plan their pathways from scratch.")
- [Academic Score Calculations](https://help.salesforce.com/s/articleView?id=sfdo.ec_academic_score_calculations.htm&release=264.0.0&type=5 "Calculate academic scores, such as term GPA, for students enrolled in an academic term by using configurable policy rules. Admins define the calculation logic once, and Education Cloud applies it to every enrollment in the term in a batch.")