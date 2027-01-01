---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ee148ffae9a5f1f8f55382bb05287827e055a7f65337984f474ac0edbeba79f
title: Assign Permissions to Assessment Generation Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessment_generation_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessment_generation_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54968273528b5829afef74793f8c931058762abf8ca38e73e289e1be407175ad
description: Provide users with the permission sets and permission set licenses required to create draft assessment questions with Assessment Generation.
products:
  - Health
release: "264"
---
# Assign Permissions to Assessment Generation Users

Provide users with the permission sets and permission set licenses required to create draft assessment questions with Assessment Generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248929e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248929e60 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248929e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the appropriate user.
3. In the Permission Set License Assignment related list, click **Edit Assignment**.
4. Select these permission set licenses:
    - Generative AI Assessment Questions
    - NLP Service
    - Scoring Framework
5. Save your changes.
6. In the Permission Set Assignments related list, click **Edit Assignment**.
7. Move the following permission sets to the Enabled Permission Sets list:
    - Health Cloud Foundation
    - Scoring Framework Admin (For admin user) or Scoring Framework User (For standard user)
    - NLP Service
    - Generative AI Assessment Questions

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: Considerations for Working with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&type=5&language=en_US)
- [_Salesforce Help_: Provide Assessments to Analyze a Patient's Health](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5&language=en_US)