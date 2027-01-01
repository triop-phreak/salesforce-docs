---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d07722eaa3849ac08e5488993e845e33a670cd4ab18f32b0fdfa1237c0be5edb
title: Set Up Generative AI Suggested Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_set_up_gen_ai_suggested_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_set_up_gen_ai_suggested_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3b562cfea787e46d9b6a85a1dff989070acec83baa8626257b8321675bc75a7
description: Set up Generative AI Suggested Assessments to provide your users with AI-powered assessment suggestions based on a patient’s profile across Health Cloud, Data 360, and zero-copy external sources.
products:
  - Health
release: "264"
---
# Set Up Generative AI Suggested Assessments

Set up Generative AI Suggested Assessments to provide your users with AI-powered assessment suggestions based on a patient’s profile across Health Cloud, Data 360, and zero-copy external sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73318e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73318e66 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73318e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Before you start setting up Generative AI Suggested Assessments, ensure that Discovery Framework and Unified Search Experience for Assessments are enabled.

1. From Setup, in the Quick Find box, enter Discovery Framework Settings and then select **General Settings**.
2. Turn on **Generative AI Suggested Assessments**.
3. Under Prompt Template, click **Edit** and select Generate Suggested Assessments as the prompt template.
4. Save your changes.
5. Create an Unmetered User Based AI permission set and assign the permission set to your users. See [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US).
6. Assign the Care Plans Access, Context Service Runtime, Prompt Template Manager, Prompt Template User, Generative AI Suggested Assessments permission sets to your users.
7. If you have MCG assessments enabled, sync the MCG data from an external system.
    1. From Setup, in the Quick Find box, enter Integrated Care Management and then select **Integrated Care Management Settings**.
    2. Turn on **Sync MCG Assessment Data**.
    3. Under Integration Definition Name, click **Edit** and select the integration definition to sync the MCG data. The selected integration definition pulls the MCG assessment data from the external MCG system so you can access up-to-date assessment metadata.
    4. Save your changes.
    5. Under Permission Set, click **Edit** and select the permission set to use to sync the MCG data.
    6. Save your changes.
    7. To run a manual sync, click **Run Sync Now**. Always run a manual sync after setting up the integration definition and permission set for the first time.
8. Clone and configure the Create Assessment Metadata Library Document flow.
    1. From Setup, in the Quick Find box, enter Flows and then select **Flows**.
    2. Find and open the Create Assessment Metadata Library Document flow in Flow Builder.
    3. Click **Save as New Flow**.
    4. Enter the flow label and API name and save your changes.
    5. Configure the frequency for the flow to run, usually daily.
    6. Activate the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Before the flow's scheduled run is executed, manually run the flow at least once to generate the content document. The generated PDF contains suggested assessment metadata.

After the setup is complete, users can now see the Show Gen AI Suggestions button in the Assessments Library tab of the Assessments component.