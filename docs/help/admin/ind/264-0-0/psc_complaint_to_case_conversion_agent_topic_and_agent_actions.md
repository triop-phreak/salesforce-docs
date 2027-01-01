---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ee03b63bc9ca716d2ed406a93cf66acb71116e0dc2207fdc34f937160211618
title: Complaint-To-Case Conversion Subagents and Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_to_case_conversion_agent_topic_and_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_to_case_conversion_agent_topic_and_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 972469dade84f5c4ced5cf5d072090fe930ce428a72f201ee633933d28fc1533
description: The Complaint-To-Case Conversion subagent helps complaint intake officers to convert a public complaint to a case. It analyzes the complaint and suggests linking it to existing open cases with similar attributes like keywords and perpetrators. If no suitable existing case is found, then it facilitates the creation of a new case, ensuring all relevant information from the original complaint is carried over.
products:
  - Public Sector
release: "264"
---
# Complaint-To-Case Conversion Subagents and Agent Actions

The Complaint-To-Case Conversion subagent helps complaint intake officers to convert a public complaint to a case. It analyzes the complaint and suggests linking it to existing open cases with similar attributes like keywords and perpetrators. If no suitable existing case is found, then it facilitates the creation of a new case, ensuring all relevant information from the original complaint is carried over.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Here’s a quick look at the agent actions included in the subagent, and the related flows and prompt templates that serve as reference actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Action</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Reference Action</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Description</strong></p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Cases with Common Perpetrators</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Find Similar Cases By Perpetrator</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Finds cases from a list of cases that share at least one common perpetrator with the provided public complaint.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Create Case from Public Complaint</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Create Case from Public Complaint</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates a case from a public complaint. Then, creates a complaint case that links the public complaint to the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Add Complaint Related Participants to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Add Complaint Related Participants to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates case participant records based on the complaint participant records for a complaint associated with the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Complaint Participants Related Only to Public Complaint</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Add Complaint Related Participants to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Finds complaint participant records that are related to the public complaint but not related to the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Regulatory Code Violations Related Only to Public Complaint</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Find Regulatory Code Violations Related Only to Public Complaint</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Finds regulatory code violation records that are related to the public complaint and not related to the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Link Public Complaint to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Link Public Complaint to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates a complaint case record to link the public complaint to the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Add Complaint Related Regulatory Code Violations to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Add Complaint Related Regulatory Code Violations to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates regulatory code violation records for a case based on the regulatory code violation records for a complaint associated with the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Add Complaint Related Custody Items to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Add Complaint Related Custody Items to Case</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates custody item relation records for a case based on the custody item relation records for a complaint associated with the case.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Cases With Similar Descriptions</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Prompt Template: List IDs of Similar Cases</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Finds cases with descriptions that match the complaint summary and have a score of 0.7 or more.</p>
          </td>

        </tr>
      </tbody>
    </table>

Customize the subagent, actions, and flows available out of the box, or use them as reference to build your own components to give the agent the required capabilities to assist in your complaint-to-case conversion process.