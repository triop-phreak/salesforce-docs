---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e683221925d939c966d051b5e93eaef83a14cfa621e299fdfa53d80d99fbd4a3
title: Enable and Configure Topics for Objects in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_topics_records_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_topics_records_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21923ea92d68337d03d86c81af5d9a6a9f968d4313d84e1cc798611941c2a7e6
description: Enable topics for objects so that users can add topics to records and organize them by common themes. This powerful feature is available with or without Chatter.
products:
  - Experiences
release: "264"
---
# Enable and Configure Topics for Objects in Salesforce Classic

Enable topics for objects so that users can add topics to records and organize them by common themes. This powerful feature is available with or without Chatter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19786e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19786e81 ">To enable topics for objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19786e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Administrators can enable topics for accounts, assets, campaigns, cases, contacts, contracts, files, leads, opportunities, orders, solutions, custom objects, and English articles. For each object type, administrators specify which fields to use for topic suggestions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Topics are supported on only English Knowledge articles.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_warning.png)

Warning When topics are enabled for an object, public tags are disabled for records of that object type.

1. From Setup, enter Topics for Objects in the Quick Find box, then select **Topics for Objects**.
2. Select an object.
3. At the right, select Enable Topics.
4. Select the text fields that you want to use for topic suggestions. (From a combination of the selected fields, up to three suggestions are made from the first 2,000 characters. Suggestions depend on the text values processed by the NLP library. In certain cases, suggestions don’t appear.)
    
    Encrypted fields don’t appear in the list of selectable fields because you can't use encrypted fields for topic suggestions.
5. Click **Save**.

Now, users with access to the enabled objects and appropriate topics permissions can:

- See topic assignments and suggestions on records of that object type
- Add and remove topics from records of that object type
- To filter their list views, use topics on records of that object type

If your organization uses Chatter, users can click any topic that is assigned to a record to go directly to a topic page. On a topic page, users can see other records on the topic, people who are knowledgeable about the topic, and other related information.