---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40434ff016b259e5bd64c9399f28ec197df1b55426aebc20dbca847d41799fc1
title: Customize How and When an Account Summary is Generated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_customize_autolaunched_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_customize_autolaunched_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf25cb533cfa7c356352bd9cdd83cf0cdb32f4ea772b6559482a53ecbf4200dc
description: Customize the Generate Provider Account Territory Summary flow to fetch records of objects other than the Account object. Choose when to capture summary changes.
products:
  - Life Sciences
release: "264"
---
# Customize How and When an Account Summary is Generated

Customize the Generate Provider Account Territory Summary flow to fetch records of objects other than the Account object. Choose when to capture summary changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162660e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162660e60 ">To use Account Summarization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162660e60 ">
              <p>Life Science Commercial Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Life Sciences
                Customer Engagement Agentforce</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162660e60 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162660e60 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Flows**.
2. Select **Generate Provider Account Territory Summary** to open Flow Builder.
3. To change the time period to generate summaries, edit the GetLastVisitStartDateTime element.
4. To fetch specific objects records in the associated cross-object graph, add a Get Records element and add the filter conditions.
5. To pass the data onto custom prompt templates, clone the GetRetrieveKeyInformationSummaryandChangedInformationSummary action, and associate it with the custom prompt template. Add customizations as needed.
6. In the top-right corner, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/down_icon.png) and select **Save as New Version**.
7. Activate the flow.

#### See Also

- [Get Started Automating a Business Task with a Flow](https://help.salesforce.com/s/articleView?id=platform.process_which_tool.htm&type=5&language=en_US)