---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11627af670312d6b4a281ffa76d3a56e320e198e0e9a1a3a44a8f13b00a3c9f5
title: Manage Disclosure Questionnaire Information in Discovery Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 990c771a1b0a5b99b62161ae1c47d9c114d6b87f569a67dd949429ff3ccbb3d9
description: Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.
products:
  - Net Zero
release: "264"
---
# Manage Disclosure Questionnaire Information in Discovery Framework

Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d5827e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5827e72 ">To create questionnaire and Omnistudio form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5827e72 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5827e72 ">To enable discovery framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5827e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Discovery Framework is compatible with only Omnistudio standard objects (Omnistudio Spring '22 and later releases).

For more information, see [Manage Every Aspect of Questionnaire-Driven Information Collection](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US).

1. Enable the Discovery Framework feature setting. See [Enable Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_discovery_framework.htm&type=5&language=en_US).
2. To create questions and question versions at the same time, enable Enhanced Questions in the Discovery Framework settings. See [Configure Question Creation Settings](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_question_creation_settings.htm&type=5&language=en_US).
3. To give access to metadata APIs so that you can import and export assessment questions, assessment question sets, and assessment question versions, enable Import or Export in the Discovery Framework settings. See [Configure Import or Export Settings](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_import_or_export_settings_beta.htm&type=5&language=en_US).
4. Create disclosure assessment questions. See [Create Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US).
5. Assign questions to the assessment question set.
    
    Question sets simplify reuse of questions across contexts. See [Assign Questions to Question Sets](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_questions_to_question_sets.htm&type=5&language=en_US).
6. To collect responses from users, create and activate a form using Omnistudio. See [Create a Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_form.htm&type=5&language=en_US).
    
    Note the Type, SubType, Language, and Version of the active Omniscript. A combination of these values separated by underscores is used as the Omniscript configuration API name.
7. Assign interest tags to disclosure assessment questions so that users can search for reusable data when filling out the disclosure questionnaire. See [Assign Interest Tags to Records](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_assign_interest_tags.htm).

#### See Also

- [Build the Layout of a Form](https://help.salesforce.com/articleView?id=ind.fsc_admin_build_the_layout_of_a_form.htm&type=5&language=en_US)
- [Preview a Form](https://help.salesforce.com/articleView?id=ind.fsc_admin_preview_a_form.htm&type=5&language=en_US)
- [Activate and Deploy the Form](https://help.salesforce.com/articleView?id=ind.fsc_admin_preview_a_form.htm&type=5&language=en_US)