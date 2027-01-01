---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 553e14eda90a77295696cc21e6d614e3ea72f8bcafd34c9e8c53c374d53b82bd
title: Create Another Learning Course Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_another_learning_course_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_another_learning_course_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 306c3d788a158e142aa9aae518efb87871c20fc303adf62aeec56167b0fef016
description: Create another version of an existing learning course to capture changes to its name, credits, requirements, or other details without affecting students enrolled in earlier versions.
products:
  - Education
release: "264"
---
# Create Another Learning Course Version

Create another version of an existing learning course to capture changes to its name, credits, requirements, or other details without affecting students enrolled in earlier versions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48632e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48632e74 ">To create another learning course version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48632e74 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48632e74 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48632e74 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

**Before you begin:** Create and activate your own version of the EDU Course Operations: Update Learning Status flow. This flow sets each version's status to Draft, Published, or Archived based on whether the version is active, so that related records and program plans show the correct versions.

Another version of a course replaces the prior one and satisfies the same requirements. Earlier versions stay intact with their enrollment data. Multiple versions of a course can be active simultaneously to serve different student cohorts during a transition. When you're ready to retire a prior course version, make it inactive. On the Experience Cloud site, students continue to see the version they enrolled in, so their progress and records stay accurate.

**To create another learning course version:**

1. From the App Launcher, find and select **Learning Courses**.
2. Select the latest version of an existing learning course and click **New Version**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Always create course versions in the Learning Wizard. Manual updates to learning, learning outcome, or learning achievement records in a version chain break the link that identifies which version a student took. To change a learning achievement, create another course version in the Learning Wizard.
3. Enter new course version details.
    1. Update the name for this course version.
    2. Enter a change description.
    3. Make this version active.
    4. Update other course details.
4. Update details of prerequisites, corequisites, pre/corequisites, linked courses, recommendations, and other criteria.
    
    For example, to assign specific versions of learning courses as prerequisites, go to the Prerequisites tab. For Achievement Type, select **Learning Courses**, and then select the correct version of the prerequisite learning course. To review the version information of the selected learning course, click **View Details**.
5. To determine a student's eligibility for a course during a specific time frame, add educational characteristic requirement assignments. Click **Educational Characteristics**, and enter the required details.
6. Update learning outcomes.
7. Save your changes.

After you create another course version, the learning course record shows its version number and change description. Review the full version history on the Learning Course Versions tab.

SEE ALSO:

- [Manage Courses, Programs, and Learning Offerings](https://help.salesforce.com/s/articleView?id=sfdo.ec_learning_management.htm&release=264.0.0&type=5 "Use Learning Wizard or Business APIs in Education Cloud to manage your courses, programs, or other learning offerings.")
- [Create a Learning Course](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_course.htm&release=264.0.0&type=5 "Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning course.")