---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8068bfe96c5bca606f76df56158177ddbaff34cf3abe27e8ae4f8539025fa2d3
title: Manage Quote-to-Cash from Your AI Agent with Revenue Cloud Skills (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_headless_quote_to_cash.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_headless_quote_to_cash.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c4c15383803c35a8ae7dcf232f6003a4938bb0457f8cb792603f659ad5c75cb
description: Connect your AI agent, such as Claude, to the Headless 360 Model Context Protocol (MCP) server (beta), and describe what you need in natural language. Product catalog, quote, approval, order, and asset work happens in the AI agent, so revenue operations teams, reps, and approvers skip the extra trips into Lightning Experience. Use the AI agent to create your product catalog in bulk, build and edit quotes, and keep approvals moving to turn quotes into orders.
products:
  - Cross Cloud
release: "264"
---
# Manage Quote-to-Cash from Your AI Agent with Revenue Cloud Skills (Beta)

Connect your AI agent, such as Claude, to the Headless 360 Model Context Protocol (MCP) server (beta), and describe what you need in natural language. Product catalog, quote, approval, order, and asset work happens in the AI agent, so revenue operations teams, reps, and approvers skip the extra trips into Lightning Experience. Use the AI agent to create your product catalog in bulk, build and edit quotes, and keep approvals moving to turn quotes into orders.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Revenue Cloud Advanced license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**Who:** To run the quote-to-cash lifecycle, you need access to the Headless 360 MCP server (beta) and these skills and permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231290e59">Skill</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231290e62">Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e59 ">revenue-catalog-management</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e62 ">
            <p>Advanced CSV Data Import permission set</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Administer Revenue Cloud Agentic APIs</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e59 ">revenue-quote-management</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e62 ">
            <p>Salesforce Pricing Design Time User</p>
            <p>AND</p>
            <p>Create on Quotes</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e59 ">approvals-management</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e62 ">
            <p>Run Flows</p>
            <p>AND</p>
            <p>Approval Admin</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e59 ">revenue-order-management</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e62 ">
            <p>Create Orders from Quotes</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e59 ">revenue-asset-management</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d231290e62 ">
            <p>Manage Revenue Cloud user permission set</p>
            <p>AND</p>
            <p>Read, Create, Edit, and Delete on Assets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
          </td>

        </tr>
      </tbody>
    </table>

**Why:** Use these skills together to take a deal from product catalog to asset management.

- Create your product catalog in bulk. Give the agent a CSV or JSON table of products, selling models, and prices. The agent loads the whole table in one step and reports every row that fails.
- Build and edit quotes. Describe the quote that you want. The agent creates the quote with priced lines. You can add, update, or delete lines and reprice.
- Keep approvals moving. Ask the agent to submit a quote for approval or recall a submission. As an approver, approve or reject a work item and provide your comments.
- Turn quotes into orders. Tell the agent to convert an accepted quote into a draft order, edit its lines, and activate it.
- Manage what customers own. Ask the agent to show a customer's assets, and then amend, renew, or cancel them.

**How:** Activate the Headless 360 MCP server, and connect an AI agent to it. Describe what you need, and approve each change that the agent proposes.