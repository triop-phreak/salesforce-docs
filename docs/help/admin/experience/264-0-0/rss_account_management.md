---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1272896552f54687764a2b206c19dba5c2e1fed4858520a6558c3d2f809965b0
title: Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_account_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_account_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf091bea21fac2c6c6d6bf614376f1be1a5cb24b5fafd1792ecfeda11fe5b83
description: Channel managers can delegate partner users to help manage accounts. Using the Members tab, delegated account managers can activate and deactivate accounts and reset a member’s password. They can also manage branding assets that channel managers can use to create co-branded emails, marketing campaigns, and websites.
products:
  - Experiences
release: "264"
---
# Account Management

Channel managers can delegate partner users to help manage accounts. Using the Members tab, delegated account managers can activate and deactivate accounts and reset a member’s password. They can also manage branding assets that channel managers can use to create co-branded emails, marketing campaigns, and websites.

Partner users who have been granted delegated external user administration rights can access Account Management from their Experience Cloud site. From Account Management, they can manage members of their partner account from the **Members** tab.

Partner users who have been granted delegated external user administration can create and edit account brands from the **Branding** tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Add the **Account Brand** and **Members** related lists to the **Account** page layout, so partners can access member and brand information.

1. Select the **Account Management** component in the page you’re configuring.
2. Click the tab that you want to configure.
3. To view the component properties, select the Properties pane:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74757e85">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74757e88">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e85 ">
                  <samp class="parmname">Parent Record ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e88 ">{!CurrentUser.accountId}</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e85 ">
                  <samp class="parmname">Related List Name</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e88 ">Name of the related list displayed.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e85 ">
                  <samp class="parmname">List Elements to Show</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e88 ">
                  <ul>
                    <li>Breadcrumbs</li>

                    <li>Custom Title</li>

                    <li>Row Numbers</li>

                    <li>Refresh</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e85 ">
                  <samp class="parmname">Account Id</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d74757e88 ">{!CurrentUser.accountId}</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Account Management component in Experience Builder

![Account Management component in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/account_management.png)