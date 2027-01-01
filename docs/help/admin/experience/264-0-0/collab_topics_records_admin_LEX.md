---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf17d3a79f7363dadfe80ad2bf62e6619da2bf74cbb223aaf0f28a6f620c3f0
title: Configure Topics for Records in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_topics_records_admin_LEX.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_topics_records_admin_LEX.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c0b68fa2af9c1d7c1a5f233518192608bd9cb3ce6f53ebb2757966fc9917ec3
description: Add the Topics component to record pages so that your users can assign topics to records. Topics allow your users to organize records by theme. On the topic detail page, users can see all the records with a topic and filter their record list views by topic.
products:
  - Experiences
release: "264"
---
# Configure Topics for Records in Lightning Experience

Add the Topics component to record pages so that your users can assign topics to records. Topics allow your users to organize records by theme. On the topic detail page, users can see all the records with a topic and filter their record list views by topic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56647e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56647e83 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56647e83 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

By default, topics are enabled for most standard objects. To configure topics for objects, including custom objects, from Setup, enter Topics for Objects in the Quick Find box, then select **Topics for Objects**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note You can’t use encrypted fields for topic suggestions.

1. Create a record page for Lightning Experience.
    
    If you already have record pages for Lightning Experience, go to the next step.
2. In the Lightning App Builder, configure the Topics component and add it to the page’s layout.
    
    ![Topics component properties in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/topics_component_editor.png)
3. Save your page. If your page is new, activate it.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example

Users with permission can view, add, and remove topics from records.

![Topics component on a record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/topics_component_ui.png)

#### See Also

- [Enable and Configure Topics for Objects in Salesforce Classic](https://help.salesforce.com/s/articleView?id=experience.collab_topics_records_admin.htm&release=264.0.0&type=5 "Enable topics for objects so that users can add topics to records and organize them by common themes. This powerful feature is available with or without Chatter.")