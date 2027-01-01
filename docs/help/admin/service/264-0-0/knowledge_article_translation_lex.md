---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b82726c3002d08ba0ceaf017d7df313278ef1abd08dca59fcb10da1263067f77
title: Translate Articles in Lightning Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_translation_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_translation_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 270faf0a0b3ce35d6a5b07f16f4a437b38fafc7360317c78a40005a2ff82259b
description: If your organization supports a multilingual knowledge base, give support reps and authors access to translated articles. Add authoring actions to user profiles so your support reps can access primary language versions and translation drafts.
products:
  - Service Cloud
release: "264"
---
# Translate Articles in Lightning Knowledge

If your organization supports a multilingual knowledge base, give support reps and authors access to translated articles. Add authoring actions to user profiles so your support reps can access primary language versions and translation drafts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21822e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21822e58 ">To work with translated articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21822e58 ">
              <p>Manage Articles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create, Read, Edit, Delete, or Article Translation-Submit
                for Translation (depending on the actions assigned to the user profile)</p>
            </td>

          </tr>
        </tbody>
      </table>

Depending on the status of your translation, and the authoring actions assigned to your user profile, you can do the following from the translation detail page.

  
| Action | Description | Article Status |
| --- | --- | --- |
| **Archive** | Archiving an article permanently deletes its published translations, so obsolete articles don't display to support reps and customers on your organization's Salesforce Knowledge channels. | To archive a translation, archive its primary article. |
| **Assign...** | Assigns changes to the owner of the translation | Draft translations |
| **Delete** | Deleting a translation permanently removes it from the knowledge base. You can't undelete a draft translation. | Draft translations |
| **Edit** | Editing modifies the translation's content or properties. | Draft and published translations |
| **Preview** | Previewing shows how the translation appears to end users. Voting and Chatter information isn’t available when previewing a Knowledge article. | Draft and published translations |
| **Publish...** | Publishing translations makes them visible in all channels selected. | Draft translations |
| **Submit for Translation** | Creates translation drafts for the current Primary Language Version. | \-- |

You can’t change channels on an article translation and then publish the article. Doing so generates an error.

When you change channels on an article, make sure that the channels on the article’s translations match the new channels. Also, publish translations before you publish the primary language version.

When accessing a draft article with a translation via its URL, the article defaults to your org’s primary language. If no primary language is set, the draft article is shown in the viewing user’s language, when available.

When you send a draft article out for approval, it gets locked and you cannot perform authoring actions.

To add authoring actions to a page layout created specifically for translations:

1. Click the **Object Manager** tab and select the **Knowledge** object.
2. Select a page layout from the **Page Layout** list. For example, a page layout that has already been created for translated articles.
3. From **Mobile and Lightning Actions**, drag **Publish**, **Edit**, **Delete**, **Assign**, and **Submit for Translation** actions onto the page.
4. Save your changes.