---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f7da571764055c71a7393d24c91b39d619a5c76863b34cd0011252f2f98058
title: Set Up Prefill Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_setup_prefill_assessment_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_setup_prefill_assessment_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0422dad13b66639bcf98787e142897d4b1badbeb3e47db668355cc8c9512e2e
description: With the Prefill Assessment Questions feature, your users can reuse the responses that they provided for similar questions in a past assessment. They can save the time and effort of responding to the same type of questions repeatedly.
products:
  - Life Sciences
release: "264"
---
# Set Up Prefill Assessment Questions

With the Prefill Assessment Questions feature, your users can reuse the responses that they provided for similar questions in a past assessment. They can save the time and effort of responding to the same type of questions repeatedly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216825e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216825e55 ">To set up prefill assessment questions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216825e55 ">
              <p>Health Cloud Starter </p>
              <p>AND</p>
              <p>Study Manager for Site Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

1. In the Site Management guided setup, under Get Your Org Ready for Assessments, click **Go to Setup** next to Set Up Prefill Assessment Questions.
2. Turn on Prefill Assessment Questions.
3. To set up the prefill questions, click **Set Up Prefill Questions**. For more information, see [Prefill Assessment Questions with Previously Submitted Responses in a Discovery Framework Omniscript](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prefill_questions.htm&type=5&language=en_US).
4. To configure the prefill assessment question decision table, click **Configure Decision Table**.
5. Add the decision table property to Omniscripts, and click **Mark as Complete**.
6. To add the prefill feature to the Omniscript, activate the SiteAssessment\_QuestionResponse integration procedure, and click **Mark as Complete** next to Add Prefill Feature to Omniscripts.
7. To assign the required permission sets to the users to invoke the decision table, under Assign Permission for Decision Tables, click **Assign Permission** next to Assign Run Decision Table Permission.

#### See Also

- [_Salesforce Help_: Prefill Assessment Questions with Previously Submitted Responses in a Discovery Framework Omniscript](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prefill_questions.htm&language=en_US)