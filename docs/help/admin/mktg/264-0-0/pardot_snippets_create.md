---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 235859035ffa0a3225d4f2e7306971f2d69fc71d85937831c0958b10913d1625
title: Create and Manage Snippets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_snippets_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_snippets_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fed424a17d9f0250ad26475491a8a0dcf9676e0d56294e363bb5b81bc0d38c5
description: After you create a snippet, you can edit it at any time and the changes appear wherever it’s used. You can also change which campaign a snippet is assigned to. Use the merge field picker to choose and place the snippet you need in the marketing asset you’re working with.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create and Manage Snippets

After you create a snippet, you can edit it at any time and the changes appear wherever it’s used. You can also change which campaign a snippet is assigned to. Use the merge field picker to choose and place the snippet you need in the marketing asset you’re working with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Campaign Snippets are available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with any <span>Account Engagement</span> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business Snippets are available in Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span> <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106137e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106137e103 ">To create, edit, and place snippets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106137e103 ">
              <p><span>Account Engagement</span> User, CRM User, Sales Cloud User, or Service Cloud User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Account Engagement</span>, CRM User, Sales User, or Service User permission set
                license</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note To ensure proper syncing, assign a permission set license or permission set for all Snippets users, including the connector user.

Snippets are available in three places: the Snippets tab, the Snippets page in the Content tab, and the Snippet Assignment related list on an associated campaign. Each time you create a snippet, it appears on the Snippets tab where it can be edited or deleted.

1. On the Snippets tab, click **\+ New Snippet**.
2. Name your snippet, enter a value, and then save it.
3. On the snippet record, click **Related** and then, click **New**.
4. In the Assignment field, choose whether to scope your snippet to **Business Units** or **Campaigns**.
    
    ![The New Snippet Assignment modal shows the selector menu expanded and lists Business Units and Campaigns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_snippets_create.png)
5. Select the business unit or campaign you want, and click **Save**.
6. Enter values for Snippet Name and API Name.
    
    The API name must be unique to the assignment and can’t be changed.
7. Enter the snippet content in the Value field.
8. Save the snippet.