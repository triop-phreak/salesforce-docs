---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20cda84710eae5dded14846c074835a2bf6bea726286f70b65be8e332f55c661
title: "Subagent: FinServ Package Wealth Advisor Client Meeting Preparation (Managed Package)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_finserv_fin_advisor_asst_topic_meeting_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_topic_meeting_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129e1a8fe0eb524268f1f690ecdb2c5e7990acd5a9251c106cc76770855b8bc5
description: The FinServ Package Wealth Advisor Client Meeting Preparation subagent helps wealth advisors gather, review, and organize client details to prepare for a client meeting. This includes retrieving and summarizing client data, reviewing portfolio performance, checking financial goals, and identifying upcoming life events.
products:
  - Financial Services
release: "264"
---
# Subagent: FinServ Package Wealth Advisor Client Meeting Preparation (Managed Package)

The FinServ Package Wealth Advisor Client Meeting Preparation subagent helps wealth advisors gather, review, and organize client details to prepare for a client meeting. This includes retrieving and summarizing client data, reviewing portfolio performance, checking financial goals, and identifying upcoming life events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33789e67">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">To use <span>Financial Services Cloud</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">
            <p>Financial Services Cloud Extension</p>
            <p>OR</p>
            <p>FSC Foundation</p>
            <p>OR</p>
            <p>FSC
              Sales</p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;">FSC Service</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">To use FinServ Package Financial Advisor Assistance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">
            <p>Einstein for Financial Services user permission</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Financial Advisor Assistance setting</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">Agent Platform Builder permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">To run Prompt Templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33789e67 ">Execute Prompt Templates user permission</td>

        </tr>
      </tbody>
    </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FinServPkgWealthAdvisorClientMeeting</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify by Record Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_financial_details.htm&amp;language=en_US" target="_blank">FinServ Package Summarize Financial
                  Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_goals.htm&amp;language=en_US" target="_blank">FinServ Package Summarize Financial
                  Goals</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_portfolio.htm&amp;language=en_US" target="_blank">FinServ Package Summarize Portfolio
                  Performance</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_get_life_events.htm&amp;language=en_US" target="_blank">FinServ Package Get Client Life Events</a></p>
            </td>

          </tr>
        </tbody>
      </table>