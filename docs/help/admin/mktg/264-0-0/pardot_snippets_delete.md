---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2ddd9a346bb40a92f8770bbe07023d7a9854a897bb501133f5334499e0830f0
title: Delete a Snippet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_snippets_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_snippets_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2866eb198c39e9df9204b6e4fb74b9df2a9812bb3d71110d64d57413f1b5dcd9
description: If you’re done with a snippet and know that you don’t need it anymore, you can delete the snippet record or just its assignment. Don’t forget to remove the snippet tag from any assets that use it.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Delete a Snippet

If you’re done with a snippet and know that you don’t need it anymore, you can delete the snippet record or just its assignment. Don’t forget to remove the snippet tag from any assets that use it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Campaign Snippets are available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with any <span>Account Engagement</span> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business Snippets are available in Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span> <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85889e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85889e103 ">To delete a snippet assignment or snippet record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85889e103 ">
              <p><span>Account Engagement</span> User, CRM User, Sales Cloud User, or Service Cloud User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Account Engagement</span>, CRM User, Sales User, or Service User permission set
                license</p>
            </td>

          </tr>
        </tbody>
      </table>

To delete an entire snippet record, including all of its assignments, open the snippet from the Snippets tab and delete it.

To delete a snippet’s relationship to a campaign, but keep the snippet record and its content, follow these steps.

1. Open the campaign a snippet is assigned to, and find the Snippet Assignments related list.
2. Click the ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/actions_button.png) next to the snippet you want to unassign, and select **Remove**.
3. Confirm when prompted.

When you delete an assignment, the snippet no longer appears in the merge field picker for that campaign’s content.