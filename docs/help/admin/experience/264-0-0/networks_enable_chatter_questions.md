---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7980b53d65a0d59efa163c3dfc943342c2fa763a95600b5c54347b6b62cff538
title: Enable Chatter Questions in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable_chatter_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable_chatter_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf89f404f4958954b6c86d5fc6f0a42237b1a1b814d02b444272733c47602d0d
description: Chatter Questions helps you promote engagement by giving users the ability to ask and answer questions in their Chatter feed, in groups, and in records. Members in your users’ groups and Experience Cloud sites can answer questions in Chatter just as they would comment on a Chatter post. Users in sites built on the Customer Service template can also attach files to questions.
products:
  - Experiences
release: "264"
---
# Enable Chatter Questions in Your Experience Cloud Site

Chatter Questions helps you promote engagement by giving users the ability to ask and answer questions in their Chatter feed, in groups, and in records. Members in your users’ groups and Experience Cloud sites can answer questions in Chatter just as they would comment on a Chatter post. Users in sites built on the Customer Service template can also attach files to questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chatter Questions is available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Developer</strong>, <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47362e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47362e77 ">To edit the global publisher layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47362e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To set up Chatter Questions, add the Question action to the global publisher layout. In orgs created after Summer ’14, the Question action is automatically added, but we recommend dragging it to the far left to increase its visibility.

![Chatter Question in the Customer Service template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_attach_files_questions.png)

1. From Setup, enter Publisher Layouts in the Quick Find box, then select **Publisher Layouts**.
2. Click **Edit** next to the global publisher layout.
3. Drag the Question action from the palette to the global publisher layout. If the Question action already appears in the layout, drag it to the location where you want it.
4. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note If you're using a customized publisher layout in groups or on records, make sure that the Question action is added to those layouts as well.

- **[Enable Upvotes and Downvotes](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_updown_vote.htm&release=264.0.0&type=5)**  
    Enable upvoting and downvoting in lieu of liking questions and answers in your Experience Cloud site. When you enable upvoting and downvoting, members see an **Upvote** option under a question or answer and a **Downvote** option on the question or answer’s overflow menu. The **Like** option goes away. Upvoting and downvoting are disabled by default in Experience Cloud sites created in Spring ’19 and later.

#### See Also

- [Track Use of Chatter Questions in Your Salesforce Organization and Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_questions_reporting.htm&type=5&language=en_US)