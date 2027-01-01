---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdd8ba25d597b5ce718bddacf8fe5d17bad0584ee18a5c7ffb082b99a62bda4c
title: Merge Ideas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ideas_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ideas_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa61506c3fad5bb5f605066e330d07c90c690ab126769050ce4bfdcf055b5b34
description: Merge duplicate ideas together so one idea becomes the parent to one or more child ideas.
products:
  - Service Cloud
release: "264"
---
# Merge Ideas

Merge duplicate ideas together so one idea becomes the parent to one or more child ideas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24140e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24140e54 ">To merge multiple ideas: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24140e54 ">Edit on ideas</td>

          </tr>
        </tbody>
      </table>

As more users contribute to a zone, the number of duplicate ideas often increases. Duplicate ideas make it difficult to measure feedback because votes and comments are spread out over many similar ideas.

Note the following about merging ideas.

- After you merge ideas they can’t be separated.
- All votes belonging to child ideas are transferred to the parent idea. If the same community member votes for two ideas that are eventually merged, only the vote for the parent idea is kept; the vote for the child idea is discarded.
- Users can vote for and add comments to only a parent idea.
- You can’t merge ideas in separate zones.
- Deleting a parent idea automatically deletes all child ideas. Child ideas can’t be deleted individually.
- The parent idea doesn’t inherit the status and category values of its child ideas.
- When an idea is merged and becomes a child idea, the child idea still appears on the Ideas Submitted page. But it doesn’t appear on any other pages in a zone member's [Recent Activity](https://help.salesforce.com/s/articleView?id=service.ideas_myprofile.htm&release=264.0.0&type=5 "Your Recent Activity page contains a summary of all the recent activity that relates to your participation within a zone. Here’s how to access it.").
- Merged ideas don’t appear in the list of submitted ideas on the Idea Themes detail page and aren’t counted in the Submitted Ideas field.
- When you merge a child idea, you can no longer edit the Idea Theme field.
- A child idea that has been merged is still visible to the user who submitted the idea from the Ideas Submitted list on the user’s Recent Activity page.

To locate duplicate ideas and merge them together:

1. On the Ideas tab, click the title of an idea that you want to merge.
2. On the idea's detail page, click **Find Duplicates**. Salesforce searches all the ideas within the zone and displays the five ideas with titles that most closely match the current idea's title.
3. If the Possible Duplicates list doesn’t contain any ideas that you want to merge, enter keywords in the Search for Duplicates field and click **Search**. Salesforce displays a new list of possible duplicate ideas.
4. From the Possible Duplicates list, select the ideas that you want to merge. To view the details of a possible duplicate idea, click the idea's title. Use your browser's back button to return to the search results.
5. Click **Merge with Current Idea**.
6. Select the idea that you want to be the parent idea, and click **Merge**.
7. T to complete the merge, click **OK**.