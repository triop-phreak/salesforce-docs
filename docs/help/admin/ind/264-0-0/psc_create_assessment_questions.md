---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92e3e197aa9a4ab57f3bb9b7adc235ebd8736805c771dca14cfbb56b446030dd
title: Create Dynamic Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_assessment_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_assessment_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c23fe9866858da33e464c4505bfd6e9c013bddd6cc8c977182e8aa08c175ba5
description: Create categories for logical groups of questions so that the questions are easy to find and use. Then create the actual questions for the assessment. If you’re setting up Dynamic Assessments for inspections, grantmaking, or investigative case management, relate the questions to regulatory codes and violation types.
products:
  - Public Sector
release: "264"
---
# Create Dynamic Assessment Questions

Create categories for logical groups of questions so that the questions are easy to find and use. Then create the actual questions for the assessment. If you’re setting up Dynamic Assessments for inspections, grantmaking, or investigative case management, relate the questions to regulatory codes and violation types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111931e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111931e64 ">To access, create, and edit assessment questions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111931e64 ">Industries Assessment permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111931e64 ">To edit picklists:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111931e64 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111931e64 ">To create regulatory code use and violation type use records:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111931e64 ">Dynamic Assessment Access permission set</td>

            </tr>
          </tbody>
        </table>

## Create Assessment Question Categories

Group assessment questions for different scenarios by using the Category picklist field. You use categories to search for questions when you add them to an Omniscript assessment form.

By default, we include two assessment question categories: Demographic and Financial. Create additional categories for inspections, complaints, and other high-level types of assessments. Or, create categories for specific types of assessments, such as Roof Inspection, Fire Safety Inspection, Electrical Inspection, Solar Permit, and Public Safety Complaint.

1. In the object management settings for Assessment Question, click **Fields & Relationships**, and then click **Category**.
2. In the Category Picklist Values section, click **New**.
3. On separate lines, enter the Category values.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example For a Dynamic Assessment for a salon fire safety inspection, create the category Fire Safety Inspection.

You can also use question sets to group questions by context. See [Assign Questions to Question Sets](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_questions_to_question_sets.htm&type=5&language=en_US).

## Create Assessment Questions

Create questions to capture information about the site, conditions, circumstances, applicant, or situation you’re assessing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note For information on importing data and on supported data types for questions, see [Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US). Dynamic Assessments support a subset of assessment question data types.

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **New**.
3. Specify these details.
    1. Enter a name and then press Tab to populate the developer name.
    2. Select one of these supported data types: Checkbox, Date, DateTime, Decimal, Integer, Multi-select, Radio, Select, Text, Text Area, or Time.
    3. Select a category.
    4. Enter the question text.
    5. For Radio, Multi-select, and Select fields, enter response values on separate lines.
    6. Select **Active**.
        
        Active questions can be used in Omniscripts.
4. Save your work, or save it and create another question.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, create these two questions.

Question 1:

- Name: Area of Establishment
- Data Type: **Decimal**
- Category: **Fire Safety Inspection**
- Question Text: What is the square footage of the establishment?
- Active: **Yes**

Question 2:

- Name: Fire Extinguishers Present
- Data Type: **Radio**
- Category: **Fire Safety Inspection**
- Question Text: Are fire extinguishers present?
- Response values: Yes and No
- Active: **Yes**

## Relate Assessment Questions to Regulatory Codes

If you’re using Dynamic Assessments for inspections, grantmaking, or investigative case management, relate your assessment questions to regulatory codes by creating regulatory code use records. Regulatory code uses are a junction between a set of assessment questions and the applicable regulatory code. A junction object creates a many-to-many relationship between objects. When you relate assessment questions to regulatory codes, the codes show with the questions in the omni assessment task, so the person who’s conducting the assessment can see the related code while they perform the assessment task.

To relate an assessment question to a regulatory code:

1. From the App Launcher, find and select **Assessment Questions**.
2. Select the question that you want to relate to a code.
3. On the Assessment Question Versions related list, select the active question version.
4. On the Regulatory Code Uses related list, click **New**.
5. For Regulatory Code, search for and select the appropriate code. To create a regulatory code, click **New Regulatory Code**.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, create a regulatory code use record that relates the Fire Extinguishers Present question to regulatory code 19.05 Fire Code. If necessary, create these records.

Regulatory Authority:

- Name: Department of Building Inspection

Regulatory Code:

- Name: 19.05 Fire Code
- Subject: Fire Prevention
- Description: A minimum of one portable fire extinguisher complying with Section 906 with a minimum 4-A rating or other approved onsite fire–extinguishing equipment.
- Type: **Section**
- Effective From: **3/15/2020**
- Regulatory Authority: **Department of Building Inspection**

## Relate Assessment Questions to Violation Types

If you’re using Dynamic Assessments for inspections, grantmaking, or investigative case management, relate assessment questions to violation types by creating violation type use records. Violation type uses are a junction between a set of assessment questions and the applicable violation type. When you relate assessment questions to violation types, the violation types show with the questions in the omni assessment task, so the person who’s conducting the assessment can record violations that they observe while they perform the assessment task.

To relate an assessment question to a violation type:

1. From the App Launcher, find and select **Assessment Questions**.
2. Select the assessment question that you want to relate to a violation type.
3. On the Assessment Question Versions related list, select the active question version.
4. On the Violation Type Uses related list, click **New**.
5. For Violation Type, search for and select the appropriate code. To create a violation type, click **New Violation Type**.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, create a violation type use record that relates the Fire Extinguishers Present question to violation type Fire extinguishers not present. If necessary, create a violation type record:

- Name: Fire extinguishers not present
- Type: **Health and Safety**
- Severity: **Major Violation**

#### See Also

- [Create Regulatory Code Records](https://help.salesforce.com/s/articleView?id=ind.psc_create_a_regulatory_code.htm&release=264.0.0&type=5 "Define regulatory codes, or sets of rules that are required to ensure safety and quality for the issuance of certain licenses and permits, in Public Sector.")
- [Create Violation Types](https://help.salesforce.com/s/articleView?id=ind.psc_create_violation_type.htm&release=264.0.0&type=5 "Represent the various types of violations recorded during inspections for license and permit applications.")