---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f6e35fe5bfc50963493392179317b0c7062ec4ccde5bf01c71f7404e1c48034
title: Create a Use Case Configuration for Assessment Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessment_generation_usecase_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessment_generation_usecase_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f7e85de63ba19092fac44e8ec68bb1476e5c06aae713cd0e4f1da3e41fe1b0c
description: Extract and generate questions from your uploaded document by setting up a use case configuration of type Assessment Questions Extraction.
products:
  - Health
release: "264"
---
# Create a Use Case Configuration for Assessment Generation

Extract and generate questions from your uploaded document by setting up a use case configuration of type Assessment Questions Extraction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59336e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59336e60 ">To create a use case configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59336e60 ">Generative AI Assessment Questions</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries AI Setup, and then select **New Use Case Configuration**.
2. Select **Assessment Questions Extraction** as the configuration type.
3. Enter a unique configuration label.
4. Enter a description.
5. Click **Save and Continue**.
6. To activate the use case configuration, click **Activate** and then confirm the action on the confirmation window.

Now that you’ve enabled Assessment Generation, assign the required permissions to your users.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: Considerations for Working with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&type=5&language=en_US)
- [_Salesforce Help_: Provide Assessments to Analyze a Patient's Health](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5&language=en_US)