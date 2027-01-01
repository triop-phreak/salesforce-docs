---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 183eb7c09dfa3bddcae870d803e59bd3ae6afed1f6614a1ee743e6f2c49c2ef1
title: Configure Account Summarization for Briefings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_briefings_configure_account_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_configure_account_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 776de256369d6a0cfcd1ffa29cb79b571f31f6af4fe8b00fae3ef20e75d89ddb
description: Enable Account Summarization as the data source for Briefings so Salesforce can generate audio briefings for each account with a scheduled visit. Account summarization provides contextually relevant smart summaries of accounts to help users quickly understand key details and insights.
products:
  - Life Sciences
release: "264"
---
# Configure Account Summarization for Briefings

Enable Account Summarization as the data source for Briefings so Salesforce can generate audio briefings for each account with a scheduled visit. Account summarization provides contextually relevant smart summaries of accounts to help users quickly understand key details and insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29464e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29464e60 ">To set up and configure Briefings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29464e60 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Account Summarization uses LLM tokens to generate summaries. Make sure you account for token usage and associated costs.

1. From Setup, in the Quick Find Box, find and select **Life Sciences for Customer Engagement Setup**.
2. In the Setup page, go to the Configure Account Summarization For Customer Engagement section.
3. Make sure that the **Account Summarization** toggle is enabled and all the necessary configuration is completed for Account Summarization.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Account Summarization is the data source for Briefings.

#### See Also

- [_Salesforce Help:_ Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization.htm&language=en_US)