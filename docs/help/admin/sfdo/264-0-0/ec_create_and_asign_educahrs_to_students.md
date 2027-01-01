---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 909fa59d481d4ba76c5b111c518043ded26b3098d00906f00be9bfbf2a2557a9
title: Create and Assign Educational Characteristics to Students
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_and_asign_educahrs_to_students.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_asign_educahrs_to_students.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1db6ece9986b2db48669616b29d719c90daf44d3b6ea5086e07262b778a73ac0
description: To determine a student's eligibility for a course during a specific time frame, define and assign educational characteristics.
products:
  - Education
release: "264"
---
# Create and Assign Educational Characteristics to Students

To determine a student's eligibility for a course during a specific time frame, define and assign educational characteristics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63024e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63024e71 ">To create and assign educational characteristics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63024e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63024e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63024e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

1. Create educational characteristic types, such as academic profile, undergraduate, or dean’s list.
    
    A type is a category of educational characteristics. You can create hierarchies among educational characteristic types, up to three levels. For example, you can have Academic Profile as the parent type of Undergraduate, and then nest Dean’s List below Undergraduate.
    
    1. From the App Launcher, find and select **Educational Characteristic Types**.
    2. Click **New**, and enter a name and description.
    3. Save your changes.
    4. Repeat these steps for each educational characteristic type that you want to create.
    5. (Optional) Assign each educational characteristic type a parent type.
2. Create identity-based educational characteristics, such as senior, first-generation, athlete, or English major.
    
    Each characteristic has an associated type. For example, senior is a characteristic of the Academic Profile type.
    
    1. From the App Launcher, find and select **Educational Characteristics**.
    2. Click **New**, and enter a name and description.
    3. Assign an educational characteristic type, and make it active.
        
        Only active educational characteristics are available for assignment to students.
    4. Make the educational characteristic visible to students in the Course Search and Registration portal.
    5. Save your changes.
    6. Repeat these steps for each educational characteristic that you want to create.
3. Assign educational characteristics to students.
    1. From the App Launcher, find and select **Educational Characteristic Assignments**.
    2. Click **New**.
    3. Select a student account, and select a student in the account.
    4. Assign the student an educational characteristic.
    5. Assign a predefined academic internal, or specify a date range.
        
        An educational characteristic assignment is valid only in the specified time frame. The time-bound assignments help you track a student’s history. For example, a student had an Athlete attribute in Fall 2024 but no longer has that attribute in Spring 2025.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note
        
        - If you don’t specify an end date for a date range, the assignment remains active indefinitely.
        - Make sure that the date range completely overlaps with the academic session, term, or year of a course offering. Otherwise, the student loses their eligibility to register for a course offering in that year, term, or session. For example, the Spring 2026 term runs from January 1 to April 30, 2026. If you apply a date range of January 2 to April 30, 2026, the student is ineligible for the Spring 2026 term registration.
        - For the same student, the date range of one assignment record can’t fall within the date range of another record. For example, Assignment A has a date range of December 1, 2025 to January 1, 2026. If Assignment B has a date range of December 3, 2025 to January 1, 2026, Assignment B causes an error.
    6. Save your changes.
    7. Repeat these steps for each educational characteristic that you want to assign.

We recommend that you create an automation to make assignments. For example, use Apex classes or a flow to assign educational characteristics automatically when a student declares their major.

SEE ALSO:

- [Enrollment Eligibility](https://help.salesforce.com/s/articleView?id=sfdo.ec_enrollment_eligibility_educhars.htm&release=264.0.0&type=5 "Use educational characteristics to manage enrollment eligibility and communicate eligibility criteria to students during course registration. Registrars define and assign identity-based attributes to students that apply to specific time frames. The registration process evaluates a student's attributes against course requirements to determine their eligibility.")
- [Prerequisites for Educational Characteristic Configuration](https://help.salesforce.com/s/articleView?id=sfdo.ec_prereqs_for_educhars_configuration.htm&release=264.0.0&type=5 "Before you create educational characteristics and requirements for enrollment eligibility, set up Course Search and Registration.")
- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)