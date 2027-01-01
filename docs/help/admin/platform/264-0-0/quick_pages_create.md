---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1cee2fe72f22b708ac26b1fd4a0152c979e8556396238bb0d9ffe1985e8c143
title: Create and Share Quick Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/quick_pages_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.quick_pages_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16d71b3723b3684c905add9ce6fad93352a5c7f47c7bd22deb7d7229774e771b
description: Use natural language to create and refine a page. Share the page with the people or groups who need it, or with your entire org. Edit the page to update its appearance or the information that it conveys. Clone a page that you created or that another user shared with you to adapt the page to your specific needs.
products:
  - Salesforce Platform
release: "264"
---
# Create and Share Quick Pages

Use natural language to create and refine a page. Share the page with the people or groups who need it, or with your entire org. Edit the page to update its appearance or the information that it conveys. Clone a page that you created or that another user shared with you to adapt the page to your specific needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with Foundations and Agentforce 1. Limited free access is available in <strong>Performance</strong> and <strong>Developer</strong> editions. Unavailable in Alibaba Cloud and Salesforce Government Cloud. Flex Credit and Unmetered plans require Data 360, Digital Wallet, and the Agentic Builder Tools add-on license. Unmetered plans also require the Unmetered Platform Developer and Admin AI User license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d709e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">To create, edit, view, share, and delete Quick Pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">Create and View Quick Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">To view Quick Pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">View Quick Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">To use Flex Credits</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">
              <p>Create and View Quick Pages</p>
              <p>AND</p>
              <p>Quick Pages Foundation User
                permission</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Agentforce Developer and Admin Tools permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">To use Unmetered</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d709e70 ">
              <p>Create and View Quick Pages</p>
              <p>AND</p>
              <p>Quick Pages Foundation User
                permission</p>
              <p>OR</p>
              <p>Agentforce Developer and Admin Tools permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">The unmetered Agentforce Vibes and AI-powered developer and admin tools
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

If you don’t see the Quick Pages tab, click the App Launcher and search for and select **Quick Pages**.

## Create a Quick Page

1. On the Quick Pages tab, click **New Quick Page**.
2. Describe to the agent the page that you want, such as what information to show, how to organize it, and what type of graphics you want.
    
    For example: Show my open opportunities by stage, including name, amount, and close date.
3. Chat with the agent to refine the page.
4. Save the page.

When you create a page, Quick Pages preserves the draft of the page and your conversation with the agent even if you leave the Quick Pages tab before saving your changes. All the pages that you have access to, including drafts, are available in the Quick Pages tab.

If you have access to Agentforce Coworker, you can start your creation of a Quick Page from there. When you describe your business need to Agentforce Coworker, the agent sends a prompt to Quick Pages and gives you a link to the Quick Pages tab. You can update, save, or share the page from the Quick Pages tab.

## Edit or Clone a Quick Page

Edit or clone your own pages. You also can clone a page that another user created and then edit the copy to suit your business needs. When you edit a shared page, all users who you shared the page with can see your saved changes.

1. On the Quick Pages tab, select a page.
2. Click **Edit**.
    - To edit the page, select **Edit this page**.
    - To make a copy of the page, select **Clone this page**.
3. Chat with the agent to update the page if necessary, such as to refine the page design or add information.
4. Save the page.

When you clone a page, you start with a fresh conversation history for that copy of the page. Changes to a cloned page affect only the copy, not the original page.

Quick Pages preserves your conversation history with the agent, so when you return later to edit a page, you can see a record of your earlier chats about that page. If you edit a page and don’t save it, Quick Pages preserves the conversation history and your requested changes in the draft. However, the published page shows the last saved version.

To download your conversation history with the agent as a Markdown file, for example to keep a copy of it outside of Salesforce, use the download icon in the chat window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-quick_pages-264-0-0-production-enus/a13fe3d8-09cc-41b6-ad29-c3e3215b588d/images/icon_note.png)

Note To delete your conversation history with the agent, delete the associated Quick Page. To keep the page but delete the conversation history, clone the page, then delete the original page.

## Share a Quick Page

You can share a page with individual users, with public groups in the org, or with the entire org.

1. On the Quick Pages tab, select a page.
2. Click **Share**.
    - To share the page with all internal users, select All org.
    - To share the page with individuals or public groups in the org, search for and select the names in **Add people or groups**.
3. Save your changes.

Standard users can share the pages that they create. Quick Pages respect existing Salesforce permissions. On shared pages, users can see only the data that they have access to, so different viewers can see more or fewer details than you can, depending on their Salesforce access.

To unshare a Quick Page, click **Share** on the page that you want to make private. Remove the names of the individuals or public groups that you shared the page with, and save your changes.

#### See Also

- [_Agentforce Coworker Developer Guide_: Create a Quick Page with Agentforce Coworker (Beta)](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-create-quick-page.html)