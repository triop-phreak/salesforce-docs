---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7acc0b5140ce892785d44749ddd09a85c2d433a6b68f57d2d52f8f2aefb1fd60
title: "Subagent: Wealth Advisor Client Meeting Preparation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_financial_advisor_assistance_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c6486e371e4560075a206db8371805f07f1f6b50b00043d83c645de0923172
description: The Wealth Advisor Client Meeting Preparation subagent helps wealth advisors gather, review, and organize client details to prepare for a client meeting. This includes retrieving and summarizing client data, reviewing portfolio performance, checking financial goals, and identifying upcoming life events and pending tasks.
products:
  - Financial Services
release: "264"
---
# Subagent: Wealth Advisor Client Meeting Preparation

The Wealth Advisor Client Meeting Preparation subagent helps wealth advisors gather, review, and organize client details to prepare for a client meeting. This includes retrieving and summarizing client data, reviewing portfolio performance, checking financial goals, and identifying upcoming life events and pending tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">WealthAdvisorClientMeeting</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_record_alerts.htm&amp;language=en_US" target="_blank">Create Record Alerts</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_update_agenda_draft.htm&amp;language=en_US" target="_blank">Create or Update Agenda Draft</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_get_life_events.htm&amp;language=en_US" target="_blank">Get Client Life Events</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify by Record Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_review_asset_allocation.htm&amp;language=en_US" target="_blank">Review Asset Allocation</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_summarize_account_record_alerts.htm&amp;language=en_US" target="_blank">Summarize Account Record Alerts</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_portfolio.htm&amp;language=en_US" target="_blank">Summarize Account Financial Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_summarize_agenda_drafts.htm&amp;language=en_US" target="_blank">Summarize Agenda Drafts</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_plans_goals.htm&amp;language=en_US" target="_blank">Summarize Financial Plans and Goals</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_household_financial.htm&amp;language=en_US" target="_blank">Summarize Household Financial Details</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_portfolio.htm&amp;language=en_US" target="_blank">Summarize Portfolio Performance</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Guidelines and Considerations

- The actions included with this subagent respect permissions and sharing settings.