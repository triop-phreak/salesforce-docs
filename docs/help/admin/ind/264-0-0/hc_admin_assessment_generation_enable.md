---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 389668f666310445bf8bc9cc081466f4fe54faf5c2074035216f4914b80747e3
title: Enable Assessment Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessment_generation_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessment_generation_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d10eb65cfc3c113fd1b9cb413a98e6513e28252da390c72f31eda1b91fd9e6a
description: Before you get started with Assessment Generation, enable the feature from the settings page.
products:
  - Health
release: "264"
---
# Enable Assessment Generation

Before you get started with Assessment Generation, enable the feature from the settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174077e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174077e60 ">To enable Assessment Generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174077e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

**Prerequisite**: [Turn on Einstein generative AI in Setup](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Industries AI Setup, and then select **Industries AI Setup**.
2. Turn on Industries AI Setup.
3. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
4. Turn on Discovery Framework and Generative AI Assessment Questions.
5. From Setup, in the Quick Find box, enter In-App, and then select **In-App Guidance**.
6. Click **Settings** and select **Salesforce Standard In-App Guidance**.
7. Save your changes.

Now that you’ve enabled Assessment Generation, assign the required permissions to your users.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: Considerations for Working with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&type=5&language=en_US)
- [_Salesforce Help_: Provide Assessments to Analyze a Patient's Health](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5&language=en_US)