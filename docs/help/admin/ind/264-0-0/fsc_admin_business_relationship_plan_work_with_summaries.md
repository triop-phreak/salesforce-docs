---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f798a8907c4109696e775da800f661718a848ac896477c274623922e6f9ae0b
title: Work with Einstein Summaries for Business Relationship Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_work_with_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_work_with_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e95002f0ffb24748105c53ee2578274277fc1a130fffe48058f4ad1395f64a3
description: By using field generation prompt templates that use real-time account plan data, you can get dynamic summaries of client relationships and interactions.
products:
  - Financial Services
release: "264"
---
# Work with Einstein Summaries for Business Relationship Plan

By using field generation prompt templates that use real-time account plan data, you can get dynamic summaries of client relationships and interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153371e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153371e60 ">To access and run prompt templates outside Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153371e60 ">
              <p style="margin-bottom:0;">Prompt Template User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.

1. Generate a relationship summary.
    1. From the App Launcher, find and select **Account Plans**.
    2. Open the Account Plan record page and go to the Summary tab.
        
        If you’re using Account Plan Lightning page, then from the App Launcher, find and select **Commercial Banking** and open Account Plan Lightning record page.
    3. On the relationship summary field of the Account plan record page, click ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/prompt_builder_edit_inline.png).
    4. To generate a draft of the field, click ![Sparkle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/prompt_builder_sparkles_inline.png).
        
        If the form field is enabled for generative AI, ![Sparkle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/prompt_builder_sparkles_inline.png) appears next to the field. If you don't see a generative AI-enabled field icon on a record field (![Sparkle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/prompt_builder_sparkles_inline.png)), then a prompt template isn't supported for the field.
    5. In the Einstein panel, review the draft that AI generates and then add it to the field.
    6. If you’re unsatisfied with the response, send a message that asks Einstein to rewrite the draft.
        
        Einstein supports brief back-and-forth conversations, so if you’re still unsatisfied with the regenerated draft, ask Einstein to revise the draft again.
    7. After you add the draft to the field, review the field and edit it, if necessary.
    8. Save the updated record.
2. To generate a summary of interactions associated with an account plan objective for the first time, go to the account plan objective record page and click **Generate Summary**.
    
    To again generate a summary of interactions, click **Refresh Summary**.