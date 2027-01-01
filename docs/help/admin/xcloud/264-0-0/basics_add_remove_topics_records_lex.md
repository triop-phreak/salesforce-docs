---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b7b6fb1aded6f0dd41d3ec7687d8a34b4dff0c4c70c3adf88e39786637693f
title: Add and Remove Topics from Records in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_add_remove_topics_records_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_add_remove_topics_records_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1c3f51c1cb9cc6ded320ffac31a623f1fc432559477ae9eb4e2119c88bac4d3
description: Add topics to records to organize the records around common themes and view them on topic detail pages.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add and Remove Topics from Records in Lightning Experience

Add topics to records to organize the records around common themes and view them on topic detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39915e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39915e80 ">To add new topics to a record</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39915e80 ">
              <p>Read and Edit on the record</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create Topics</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39915e80 ">To add existing topics to a record</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39915e80 ">
              <p>Read and Edit on the record</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Assign Topics</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39915e80 ">To remove topics from a record</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39915e80 ">
              <p>Read and Edit on the record</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Assign Topics</p>
            </td>

          </tr>
        </tbody>
      </table>

Your admin must add the Topics component to Lightning record pages before you can add and remove topics from records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note All topic names are public and appear in search results, but the visibility of records that have topics isn’t affected.

- In the topic editor, start typing your text. As you type, you can pick a topic from the list of suggestions or keep typing to create your own unique topic. Press Enter to add the topic to the record.
    
    Closing square brackets ( \] ) aren’t supported in topic names. Other punctuation, symbols, and separators are supported.
    
    ![Add and remove topics from records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/topics_component_ui.png)
    
    Records can have up to 100 topics.
    
    Topics on records become links to topic detail pages. If Chatter is enabled, the Feed tab on the topic detail page shows posts and comments with the topic. Whether Chatter is enabled or not, the Related tab shows records with the topic. Topics on posts on a record aren’t automatically added to a record’s topics; you must add the topics to the record. Topics are added to a file automatically when the topics are added to:a post with the file attachment or comments on a post with the file attachment.
- In the Topics component, click X next to a topic name to remove it from a record.
    
    Removing a topic unassigns the topic from the record but doesn’t delete the topic. Before you remove a topic from a record, consider whether someone else added it; they could be using the topic to track the record.