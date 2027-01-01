---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 260ac763e0b05b95cd1f998070ea4df740e9458b00c6cf13760361a6faeca318
title: Draft Policy Clauses with AI for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_draft_policy_clauses_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_draft_policy_clauses_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7128c2eb3e2a0652886b1d694aa5f6ddc629bd2490b83714e9f4db78cce650
description: Quickly create internal policy requirements by using generative AI to draft clauses based on external regulations. Using AI-generated drafts reduces manual effort and ensures your policies align with specific regulatory standards.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Draft Policy Clauses with AI for IT Compliance

Quickly create internal policy requirements by using generative AI to draft clauses based on external regulations. Using AI-generated drafts reduces manual effort and ensures your policies align with specific regulatory standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with AI IT Compliance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d51717e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51717e72 ">To create and manage Policy records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51717e72 ">Compliance Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51717e72 ">To create policies using AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51717e72 ">IT Compliance AI Admin permission set</td>

          </tr>
        </tbody>
      </table>

Smart Policy Authoring uses generative AI to analyze existing regulatory frameworks and suggest internal policy language. After AI drafts the clauses, you can review, edit, and associate them with your policy records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Always review AI-generated content for accuracy and compliance with your company's specific legal requirements.

1. From the App Launcher, find and select **IT Compliance**.
2. Open **Compliance Policies** from the navigation menu.
3. Open the policy record for which you want to draft clauses.
4. Click **Smart Policy Authoring**.
5. Select **Create Policy Clauses with Generative AI**, and click **Next**.
6. Select a regulation and choose the specific regulatory clauses to use as a source for your policy.
7. Click **Save**.
    
    Generative AI starts drafting the clauses. The drafting process can take a few minutes. You can close the window and continue working. You receive a notification when the draft clauses are ready.
8. Click **Review Policy Clause** on the notification to view the generated clauses.
9. Review the draft clauses and, if necessary, click **Edit** from the actions menu to refine the text.
10. Select the clauses you want to keep and click **Attach**.
11. Select the compliance policy version to link the clauses to, and save your changes.

You can also [create and refine policy clauses in Microsoft Word](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_manage_policies_o365.htm&release=264.0.0&type=5 "Author and refine policy content using familiar word-processing tools by integrating with Microsoft 365. Use generative AI to draft and refine clauses, collaborate with stakeholders directly in Microsoft Word, and resolve synchronization conflicts to ensure your compliance data remains a single source of truth across both platforms."). To preview the policy and reorder clauses from the policy record itself, see [Preview Policies and Reorder Clauses for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_preview_policy_clauses.htm&release=264.0.0&type=5 "To ensure your policy is organized and visually accurate for auditors, preview the document layout and reorder its clauses. Adjusting the sequence helps you prioritize critical information and maintain a logical flow.")