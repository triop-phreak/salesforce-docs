---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09eb6168b4a656f554fd4c23fa16cbbdba94d67ad155e97de8052c5121f2d4b4
title: Set Up Learning Equivalency Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prepare_data_for_transfer_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc308ddbcd86f25cb86d8b649cbede122e14774091e8eb634c0eda782192036f
description: Set up learning records and equivalencies to evaluate applicants’ prior learning for transfer credit. Map source achievements to the achievements your institution grants, then publish and activate the equivalency. These rules serve as the source of truth for your articulation and admissions staff.
products:
  - Education
release: "264"
---
# Set Up Learning Equivalency Rules

Set up learning records and equivalencies to evaluate applicants’ prior learning for transfer credit. Map source achievements to the achievements your institution grants, then publish and activate the equivalency. These rules serve as the source of truth for your articulation and admissions staff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57105e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57105e73 ">To prepare data for transfer credits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57105e73 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

To establish a functional rule, configure these objects.

![Shows the flow of information in transfer credits](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/edu_transfer_credit_objects_flow.png)

Before establishing equivalency rules, model external and internal curricula with learning, achievement, and outcome records.

- [Define a high-level learning](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5) to identify the curriculum subject matter, such as Introductory Psychology.
- [Create an external learning record](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5) to track learning activities offered by an external organization or institution. External learning is a child of the learning object.
- Create a learning course to represent a formal course offered by a college or university.
- [Create a learning achievement](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "To help applicants earn credit for their work, connect a learning to a learning achievement by using the learning outcome item. Define a source learning achievement for an external course and a target learning achievement for an internal course.") to represents the recognized result of a learning activity.
- [Generate a learning outcome item](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "To help applicants earn credit for their work, connect a learning to a learning achievement by using the learning outcome item. Define a source learning achievement for an external course and a target learning achievement for an internal course.") to connect a learning record to a learning achievement. This record defines the learning outcomes (skills or knowledge) that are satisfied when an achievement is earned.
- [Create a learning equivalency](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "Define a relationship between your institution and an external provider to track the agreement status and valid date ranges.") to define the relationship between your institution and an external provider. This record tracks the agreement status and valid date ranges.
- [Create a learning equivalency achievement mapping](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "To define the logic used to articulate and suggest credits, specify the source achievement from the applicant and the target achievement granted by your institution.") to specify the source achievement (from the applicant) and the target achievement (granted by your institution).

SEE ALSO

- [Academic Operations Data Model](https://developer.salesforce.com/docs/platform/data-models/guide/academic-operations.html)
- [Education Cloud Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/edu_cloud_standard_objects.htm)

## Create Learning Records

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Use the External Learning Wizard to create external learnings and relate them to learning outcomes. See [Define External Learning by Using the External Learning Wizard](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "Use the External Learning Wizard to create external learnings, relate them to key and additional learning outcomes, and set valid date ranges and duration.").

1. Create a learning record for any academic activity to represent the high-level subjects for both the source and target institutions.
    1. From the App Launcher, find and select **Learnings**.
    2. Click **New**.
    3. Enter a name for the learning.
    4. For courses coming from other institutions, select **External Learning** as the type.
    5. Select the institution that provides the learning as the provider.
    6. Enter the learning details.
    7. Save your changes.
2. If the learning type is External Learning, define the specific external details.
    1. From the App Launcher, find and select **Learnings**.
    2. Select an learning record where the learning type is External Learning.
    3. On the Related tab, in the External Learnings section, click **New**.
    4. Enter a name for the external learning.
    5. Enter a unique identifier and select a field of study.
    6. Select the type of external learning.
    7. Save your changes.

## Connect Learnings to Achievements

To help applicants earn credit for their work, connect a learning to a learning achievement by using the learning outcome item. Define a source learning achievement for an external course and a target learning achievement for an internal course.

1. Create learning achievement records to represent the successful completion of the external course and the internal course.
    1. From the App Launcher, find and select **Learning Achievements**.
    2. Click **New**.
    3. Select **Achievement Group** as the record type.
    4. Enter a name for the learning achievement.
    5. Enter all relevant information about the new learning achievement.
    6. Save your changes.
    7. Similarly, create additional learning achievements for the **Achievement Group All**, **Learning Course**, or **Learning Program** record types.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note Use **Achievement Group All** record type if multiple courses are required (AND condition) to earn one credit.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Use the External Learning Wizard to create external learnings and relate them to learning outcomes. See [Define External Learning by Using the External Learning Wizard](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "Use the External Learning Wizard to create external learnings, relate them to key and additional learning outcomes, and set valid date ranges and duration.").
    
    To connect the external and internal learnings and achievements, create learning outcome item records.
    1. From the App Launcher, find and select **Learning Outcome Items**.
    2. Click **New**.
    3. Select the learning associated with an external learning.
    4. Select the learning achievement for the required learning record type.
    5. Enter the minimum letter grade and minimum numeric grade.
    6. Enter the outcome item details.
    7. Save your changes.
    8. Similarly, create a learning outcome item record for an internal learning to identify the achievement that an applicant earns after a successful transfer.

## Define External Learning by Using the External Learning Wizard

Use the External Learning Wizard to create external learnings, relate them to key and additional learning outcomes, and set valid date ranges and duration.

1. From the App Launcher, find and select **External Learning**.
2. Click **New from External Learning Wizard**.
3. Enter a name for the external learning.
4. Select the active dates.
5. Enter the duration to complete the learning and select a duration unit.
6. Select an academic level.
7. Enter a unique identifier and select a field of study.
8. Select the type of external learning.
9. Enter a description.
10. Click **Next**.
11. Define key learning outcomes. If there are multiple outcomes, set one as primary.
12. Define additional learning outcomes.
13. Click **Create External Learning**.

## Create a Learning Equivalency

Define a relationship between your institution and an external provider to track the agreement status and valid date ranges.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Use the Learning Equivalency Wizard to define relationships between external and internal learnings and the learning programs. See [Define Learning Equivalency By Using the Learning Equivalency Wizard](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "Use the Learning Equivalency Wizard to define relationships between external and internal learnings and the learning programs, and the valid date ranges for the learning equivalency.").

1. From the App Launcher, find and select **Learning Equivalencies**.
2. Click **New**.
3. Enter a name for the learning equivalency.
4. Select a type of learning equivalency.
    - To make the learning equivalency available to all learners, select **General**.
    - To create custom methods, select **Discrete**.
5. To apply the rule only for credits earned during valid periods, enter the **Start Date** and **End Date**.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note You can't publish and activate a learning equivalency at the same time. Create the learning equivalency without publishing, map it to an achievement, and then publish and activate the record.

## Define Learning Equivalency by Using the Learning Equivalency Wizard

Use the Learning Equivalency Wizard to define relationships between external and internal learnings and the learning programs, and the valid date ranges for the learning equivalency.

1. From the App Launcher, find and select **Learning Equivalencies**.
2. Click **New from Learning Equivalency Wizard**.
3. On the External Learnings tab, click **Add External Learning** to map the external learning from transferring institutions to your internal learning. Select external learning and enter the learning information, such as minimum letter and numeric grades, duration and duration unit. Select the equivalency logic, and add more external learnings if needed.
4. On the Internal Learnings tab, click **Add External Learning** to select internal learning equivalent to the selected external learning. Select the internal learning and enter the learning information, such as minimum letter and numeric grades, duration and duration unit. Select the equivalency logic, and add more internal learnings if needed.
5. On the Learning Program Requirements tab, select learning program requirements for the learning equivalency. Make this equivalency available for all learning programs, or restrict to specified learning programs.
6. On the Learning Equivalency Details tab, enter the learning equivalency information, such as name, type, start and end dates, and learning category.
7. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You can't publish and activate a learning equivalency at the same time. Create the learning equivalency without publishing, map it to an achievement, and then publish and activate the record.

## Map Achievements

To define the logic used to articulate and suggest credits, specify the source achievement from the applicant and the target achievement granted by your institution.

1. From the App Launcher, find and select **Learning Equivalency Achievement Mappings**.
2. Click **New**.
3. Select the learning equivalency.
4. Select a source learning achievement for the external course.
5. Select a target learning achievement for the internal course.
6. Save your changes.

## Publish and Activate the Learning Equivalency

After mapping the learning equivalency to learning achievements, publish and activate the record to make it available for credit suggestions.

1. From the App Launcher, find and select **Learning Equivalencies**.
2. Select the learning equivalency mapped to the source and target learning achievements in learning equivalency achievement mapping.
3. From the actions menu, select **Edit**.
4. To publish the learning equivalency, select **Published**.
5. Save your changes.
6. To activate the published learning equivalency, select **Active**.
7. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You can't publish and activate a learning equivalency. Create the learning equivalency without publishing, map the learning equivalency to an achievement, try publishing, and then try activating.

## Example 1: Standard 1:1 Course Equivalency

To map an applicant’s English Composition 1 credit from Greenwich Bay Community College to Connected Campus ENGL 1001, follow these steps.

1. Create a learning record for English Composition 1 at Greenwich Bay Community.
    
    | Field | Source Learning Value |
    | --- | --- |
    | Name | English Composition 1 |
    | Description | Foundational writing course |
    | Type | External Learning |
    | Provider | Greenwich Bay Community College |
    | Duration | 3 |
    | Duration Unit | Credit Hours |
2. Create a learning record for ENGL 1001 at Connected Campus.
    
    | Field | Target Learning Value |
    | --- | --- |
    | Name | ENGL 1001: Writing I |
    | Description | Internal core writing requirement. |
    | Type | Learning Course |
    | Provider | Connected Campus |
    | Duration | 3 |
    | Duration Unit | Credit Hours |
3. Create external learning and learning course records to link the details to the learning records.
    
    External Learning
    
    | Field | External Learning Value |
    | --- | --- |
    | Name | GBCC ENG 101 Detail |
    | Learning | English Composition 1 |
    | Type | Education |
    | Description | Standard freshman composition |
    | Status | Transferable |
    
    Learning Course
    
    | Field | Learning Course Value |
    | --- | --- |
    | Name | ENGL 1001 - Writing I |
    | Learning | ENGL 1001: Writing I |
4. Create a source learning achievement record.
    
    | Field | Source Achievement Value |
    | --- | --- |
    | Name | Completed ENG 101 (GBCC) |
    | Record Type | Achievement Group All |
    | Issuer | Greenwich Bay Community College |
5. Create a target learning achievement record.
    
    | Field | Target Achievement Value |
    | --- | --- |
    | Name | Credit for ENGL 1001 (CC) |
    | Record Type | Achievement Group All |
    | Issuer | Connected Campus |
6. Link the English Composition 1 learning to the Greenwich Bay Community College’s ENG 101 achievement by using a learning outcome item.
    
    | Field | Source Outcome Item Value |
    | --- | --- |
    | Learning | English Composition 1 |
    | Learning Achievement | Completed ENG 101 (GBCC) |
    | Minimum Numeric Grade | 8 |
    | Minimum Letter Grade | B |
7. Link the ENGL 1001 learning to the Connected Campus ENGL 1001 achievement by using a target learning outcome item.
    
    | Field | Target Outcome Item Value |
    | --- | --- |
    | Learning | ENGL 1001: Writing I |
    | Learning Achievement | Credit for ENGL 1001 (CC) |
    | Minimum Numeric Grade | – |
    | Minimum Letter Grade | TC |
8. Create a Standard Writing Equivalency learning equivalency record.
    
    | Field | Value |
    | --- | --- |
    | Name | GBCC ENG 101 to CC ENGL 1001 |
    | Type | General |
    | Start Date | 12/01/2025 |
9. Create a learning equivalency achievement mapping.
    
    | Field | Value |
    | --- | --- |
    | Learning Equivalency | GBCC ENG 101 to CC ENGL 1001 |
    | Source | Completed ENG 101 (GBCC) |
    | Target | Credit for ENGL 1001 (CC) |
10. Publish and activate the learning equivalency.
    
    | Field | Value |
    | --- | --- |
    | Name | GBCC ENG 101 to CC ENGL 1001 |
    | Active | True |
    | Published | True |

## Example 2: Complex Many-to-Many Mapping

To map an applicant’s ENG 101 AND ENG 102 credit from Greenwich Bay Community College (GBCC) to Connected Campus (ENGL 1001 AND 1002) OR (COMM 1001 AND 1002), follow these steps.

1. Create learning records.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d57105e1534">Learning Record</th>
                  <th class="slds-cell-wrap" scope="col" id="d57105e1537">Field Values</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record" headers="d57105e1534">Source Learning 1</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1537">
                    <ul>
                      <li>Name: English Composition 1</li>

                      <li>Type: External Learning</li>

                      <li>Provider: Greenwich Bay Community College</li>


                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record" headers="d57105e1534">Source Learning 2</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1537">
                    <ul>
                      <li>Name: English Composition 2</li>

                      <li>Type: External Learning</li>

                      <li>Provider: Greenwich Bay Community College</li>


                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record" headers="d57105e1534">Target Learning 3</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1537">
                    <ul>
                      <li>NameENGL 1001: Writing I</li>

                      <li>Type: Learning Course</li>

                      <li>Provider: Connected Campus</li>


                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record" headers="d57105e1534">Target Learning 4</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1537">
                    <ul>
                      <li>NameENGL 1002: Writing II</li>

                      <li>Type: Learning Course</li>

                      <li>Provider: Connected Campus</li>


                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record" headers="d57105e1534">Target Learning 5</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1537">
                    <ul>
                      <li>NameCOMM 1001: Intro to Comm</li>

                      <li>Type: Learning Course</li>

                      <li>Provider: Connected Campus</li>


                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record" headers="d57105e1534">Target Learning 6</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1537">
                    <ul>
                      <li>Name COMM 1002: Public Speaking</li>

                      <li>Type: Learning Course</li>

                      <li>Provider: Connected Campus</li>


                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
              </tbody></table>
2. Create external learning and learning course records to link the details to the learning records.
    
    External Learnings: Link the external learning to the source learnings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d57105e1721">Learning Record Name</th>
                  <th class="slds-cell-wrap" scope="col" id="d57105e1724">Field Values</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record Name" headers="d57105e1721"> English Composition 1</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1724">
                    <ul>
                      <li>Learning: English Composition 1</li>

                      <li>Type: Education</li>

                      <li>Status: Transferable</li>

                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Record Name" headers="d57105e1721">English Composition 2</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1724">
                    <ul>
                      <li>Learning: English Composition 2</li>

                      <li>Type: Education</li>

                      <li>Status: Transferable</li>

                      <li>Duration: 3</li>

                      <li>Duration Unit: Credit Hours</li>

                    </ul>

                  </td>
                </tr>
              </tbody></table>
    
    Learning Courses: Link the learning courses to the target learnings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d57105e1789">Learning Course Name</th>
                  <th class="slds-cell-wrap" scope="col" id="d57105e1792">Field Values</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Course Name" headers="d57105e1789">ENGL 1001: Writing I</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1792">
                    <ul>
                      <li>Learning: ENGL 1001: Writing I</li>

                      <li>Course Number: 1001</li>

                      <li>Subject Abbreviation: ENGL</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Course Name" headers="d57105e1789">ENGL 1002: Writing II</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1792">
                    <ul>
                      <li>Learning: ENGL 1002: Writing II</li>

                      <li>Course Number: 1002</li>

                      <li>Subject Abbreviation: ENGL</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Course Name" headers="d57105e1789">COMM 1001: Intro to Comm</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1792">
                    <ul>
                      <li>Learning: COMM 1001: Intro to Comm</li>

                      <li>Course Number: 1001</li>

                      <li>Subject Abbreviation: COMM</li>

                    </ul>

                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Learning Course Name" headers="d57105e1789">COMM 1002: Public Speaking</td>
                  <td class="slds-cell-wrap" data-label="Field Values" headers="d57105e1792">
                    <ul>
                      <li>Learning: COMM 1002: Public Speaking</li>

                      <li>Course Number: 1002</li>

                      <li>Subject Abbreviation: COMM</li>

                    </ul>

                  </td>
                </tr>
              </tbody></table>
3. Create a source learning achievement record. Create achievements that group individual courses together.
    
    | Field | Source Achievement | Target Achievement A | Target Achievement B |
    | --- | --- | --- | --- |
    | Name | GBCC Writing Bundle (101 & 102) | CC English Core (1001 & 1002) | CC Comm Core (1001 & 1002) |
    | Record Type | Achievement Group All | Achievement Group All | Achievement Group All |
    | Issuer | Greenwich Bay Community College | Connected Campus | Connected Campus |
    | Field of Study | English | English | Communication |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Use the Achievement Group All record type if an applicant is to complete every course (AND condition) linked to that achievement. Use the Achievement Group record type, or any designated OR record type if any one course in the group satisfies the requirement.
4. Link the learnings to the achievements by using learning outcome items.
    
    | Learning (Master) | Learning Achievement (Parent) | Minimum Numeric Grade | Minimum Letter Grade |
    | --- | --- | --- | --- |
    | English Composition 1 | GBCC Writing Bundle (101 & 102) | 8 | B |
    | English Composition 2 | GBCC Writing Bundle (101 & 102) | 8 | B |
    | ENGL 1001: Writing I | CC English Core (1001 & 1002) | – | TC |
    | ENGL 1002: Writing II | CC English Core (1001 & 1002) | – | TC |
    | COMM 1001: Intro to Comm | CC Comm Core (1001 & 1002) | – | TC |
    | COMM 1002: Public Speaking | CC Comm Core (1001 & 1002) | – | TC |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Minimum grade information is required only on the source records.
5. Create a learning equivalency record.
    
    | Field | Value |
    | --- | --- |
    | Name | GBCC to CC Multi-Path Writing Agreement |
    | Type | General |
    | Start Date | 12/01/2025 |
6. Create learning equivalency achievement mappings.
    
    | Learning Equivalency Achievement Mapping | Learning Equivalency | Source Achievement | Target Achievement |
    | --- | --- | --- | --- |
    | GBCC to CC Mapping 1 | GBCC to CC Multi-Path Writing Agreement | GBCC Writing Bundle | CC English Core (1001 & 1002) |
    | GBCC to CC Mapping 2 | GBCC to CC Multi-Path Writing Agreement | GBCC Writing Bundle | CC Comm Core (1001 & 1002) |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note The same source achievement is used in both the learning equivalency achievement mappings. If one source can lead to multiple target options, create multiple learning equivalency achievement mapping records pointing to the same source, but different targets.
7. Publish and activate the learning equivalency.
    
    | Field | Value |
    | --- | --- |
    | Name | GBCC to CC Multi-Path Writing Agreement |
    | Active | True |
    | Published | True |