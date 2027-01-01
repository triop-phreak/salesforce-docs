---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fafc2a16ff7e97aa4a73eb799d7bb87e02e4b2f08a4ca8d8178d2b323e5715b
title: Clone and Activate the Scheduled Flow for Briefings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_briefings_clone_activate_scheduled_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_clone_activate_scheduled_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a429606213190cc7b0c6780a35b0e7766f25e1daa7b9f2a97743bc9c83b850
description: Clone and customize the Schedule Daily Briefings of Provider Accounts flow in Flow Builder to schedule audio briefing generation. Set the frequency to daily so users receive the latest briefings before each visit, ensuring they are fully prepared.
products:
  - Life Sciences
release: "264"
---
# Clone and Activate the Scheduled Flow for Briefings

Clone and customize the Schedule Daily Briefings of Provider Accounts flow in Flow Builder to schedule audio briefing generation. Set the frequency to daily so users receive the latest briefings before each visit, ensuring they are fully prepared.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154317e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154317e60 ">To set up and configure Briefings features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154317e60 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154317e60 ">To open, edit, create, activate or deactivate a flow using all flow types, elements,
              and features available in Flow Builder, including Einstein and Agentforce for Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154317e60 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important The Briefings feature uses LLM tokens to generate personalized audio briefings. Make sure you account for token usage and associated costs.

1. From Setup, in the Quick Find Box, find and select **Flows**.
    
    Alternatively, for easy access, open this flow from the Life Sciences for Customer Engagement Setup.
2. In the Flows Setup page, open the **Schedule Daily Briefings of Provider Accounts** flow.
    
    If you choose to access the flow from the Life Sciences for Customer Engagement Setup, you can skip this step.
3. To change the time to generate summaries, edit the Flow start time and set the frequency to **Daily**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Only Daily frequency is supported for Briefings.
4. Click **Save As New Flow**.
5. Enter a flow label.
    
    API name is autopopulated.
6. If necessary, enter a description.
7. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Running the scheduled flow multiple times on the same day creates duplicate Presentation Content records. Briefings do not override existing records to retain the text generated in older records. However, the mobile app only uses the latest created record to generate audio briefings.

#### See Also

- [_Salesforce Help:_ Get Started Automating a Business Task with a Flow](https://help.salesforce.com/s/articleView?id=platform.process_which_tool.htm&language=en_US)