---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b51e2fdc7a0be5896a607c63c6b2e41ec04201f38ee380afa9dfe386dd82c68d
title: Add Workspace Contributors to Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_contributors_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_contributors_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 032f8a353933f7b92da59327cf2613ce692636f436106c980e742ea289f14c9c
description: When marketers create content in Marketing Cloud Next, they use Digital Experiences tools, which require a different set of permissions. Choose a contributor role for each user who needs access to manage or create marketing content, such as emails and forms.
products:
  - Marketing
release: "264"
---
# Add Workspace Contributors to Marketing Cloud Next

When marketers create content in Marketing Cloud Next, they use Digital Experiences tools, which require a different set of permissions. Choose a contributor role for each user who needs access to manage or create marketing content, such as emails and forms.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d59421e55">User permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59421e55 ">To add contributors to a workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59421e55 ">Content Admin role</td>

          </tr>
        </tbody>
      </table>

These contributor roles are available.

- Content Admin: Users who have this role can manage users and sharing settings, create and publish all content in a CMS workspace, and assign a default brand to a marketing workspace.
- Content Manager: Users who have this role can create and publish all content in a CMS workspace and assign a default brand to a marketing workspace.
- Content Author: Users who have this role can view, edit, and create all content in a CMS workspace.

1. In the Marketing app, go to the Content tab and open your workspace.
2. Click ![the Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/resources-global/_corporate/images/gear.png), and then select **Contributors**.
3. On the Contributors page, click **Add Contributors**.
4. Search for users or public groups.
5. Next to the users or public groups that you want to add, click **+**.
6. Click **Next**.
7. For each user or public group, assign a contributor role.
8. Click **Finish**.