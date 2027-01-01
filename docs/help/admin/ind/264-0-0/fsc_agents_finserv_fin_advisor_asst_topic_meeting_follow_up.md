---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 790d6c6cd8652985fe93610bdc453d75b1353148d2ff1e7f2bfe0d9cb4d1bffa
title: "Subagent: FinServ Package Wealth Advisor Client Post Meeting Follow Up (Managed Package)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_finserv_fin_advisor_asst_topic_meeting_follow_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_topic_meeting_follow_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6baceb392ebfd05c15e48f87526f333ca167c71dfd5464dad710ceaa5a9c2e4
description: The FinServ Package Wealth Advisor Client Post Meeting Follow Up subagent helps wealth advisors manage post meeting tasks by creating financial goals, and life events. Structure and organize meeting notes. Extract financial goals, and life events from the meeting notes. Classify follow-up tasks into categories such as financial planning or documenting outcomes. If meeting notes are available, use this topic.
products:
  - Financial Services
release: "264"
---
# Subagent: FinServ Package Wealth Advisor Client Post Meeting Follow Up (Managed Package)

The FinServ Package Wealth Advisor Client Post Meeting Follow Up subagent helps wealth advisors manage post meeting tasks by creating financial goals, and life events. Structure and organize meeting notes. Extract financial goals, and life events from the meeting notes. Classify follow-up tasks into categories such as financial planning or documenting outcomes. If meeting notes are available, use this topic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38347e67">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">To use <span>Financial Services Cloud</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">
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
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">To use FinServ Package Financial Advisor Assistance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">
            <p>Einstein for Financial Services user permission</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Financial Advisor Assistance setting</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">Agent Platform Builder permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">To run Prompt Templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38347e67 ">Execute Prompt Templates user permission</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">FinServPkgWealthAdvisorClientPostMeetingFollowUp</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_create_goal.htm&amp;language=en_US" target="_blank">FinServ Package Create Financial Goal</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_create_life_event.htm&amp;language=en_US" target="_blank">FinServ Package Create Life Event</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_extract_goal.htm&amp;language=en_US" target="_blank">FinServ Package Extract Financial
                  Goals</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_extract_life_events.htm&amp;language=en_US" target="_blank">FinServ Package Extract Life Events</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_structure_meeting_notes.htm&amp;language=en_US" target="_blank">FinServ Package Structure Financial Advisor
                  Meeting Notes</a></p>
            </td>

          </tr>
        </tbody>
      </table>