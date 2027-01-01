---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 298c91ae0f7a7e29eff9741a9b8556f8b1057b71b83b018068718ca25bc4e802
title: Customize Benefit Application Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_customize_assessment_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_customize_assessment_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88568c987ba1e3364d967305f29765b970c7d02b64823a00705e31cb32c6a7e4
description: Create and edit assessment questions to capture constituent information for benefit programs in Public Sector.
products:
  - Public Sector
release: "264"
---
# Customize Benefit Application Assessment Questions

Create and edit assessment questions to capture constituent information for benefit programs in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104226e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104226e65 ">To create and edit assessment questions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104226e65 ">Industries Assessment</td>

          </tr>
        </tbody>
      </table>

The Public Sector benefit management Discovery Framework template includes dozens of assessment questions to help you gather necessary information from constituents who apply for a benefit. To see a list of the questions, in Setup, go to the Discovery Framework Sample Templates page and, for PSS\_BM v1, click **View Details**. Add assessment questions or customize existing questions to suit your needs.

## Create Assessment Questions

Create assessment questions to capture constituent information for your benefit programs.

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **New**.
3. Specify these details.
    1. Enter a name for the assessment question and then press **Tab** to fill in the Developer Name.
    2. Specify the question data type and category.
    3. Enter the question text.
    4. To make this question the active version, select **Active**.
        
        For information about the other fields, see [Create Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US) in the Discovery Framework documentation.
4. Save your changes, or save them and create another question.

## Modify Assessment Questions

Edit assessment questions from the benefit management Discovery Framework template to suit your needs.

1. From the App Launcher, find and select **Assessment Questions**.
2. From an Assessment Questions list view, select the question that you want to edit.
3. On the assessment question record page, on the Assessment Question Versions related list, click **New**.
4. Enter a name and the question text for the assessment question version.
5. To make this question the active version, select **Active**.
6. Save your changes.