---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bc7c228cdcd9190d56f5422ae7157615f1bb9dbc3f920b1548a72496ab1b2f7
title: Use Visualforce to Embed CRM Analytics Dashboards in Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_embed_community_vf.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_embed_community_vf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3356216152d6dd234c18db209554db332e8671f98fb86533955db6f3ea6cc43b
description: Share analytics with external users via CRM Analytics dashboards embedded in their site.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use Visualforce to Embed CRM Analytics Dashboards in Experience Cloud Sites

Share analytics with external users via CRM Analytics dashboards embedded in their site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in: Enterprise, Performance, and Unlimited Editions. Also available in: Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17341e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17341e58 ">To create, customize, or activate a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17341e58 ">
              <p>Create and Set Up Experiences</p>
              <p style="margin-bottom:0;">AND is a member of
                the site they’re trying to update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17341e58 ">To modify CRM Analytics settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17341e58 "><em>Analytics Growth</em> permission set license with
              Manage Analytics permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17341e58 ">To view, explore, and share embedded CRM Analytics
              dashboards for users with an Experience Cloud
              license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17341e58 ">Analytics for Communities permission set license
              with View Analytics on Communities pages
              permission</td>

          </tr>
        </tbody>
      </table>

1. To add CRM Analytics to your site, follow the high-level steps in [Share CRM Analytics in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_app_communities.htm&release=264.0.0&type=5 "With CRM Analytics in Experience Cloud sites, external users can view apps shared with them via CRM Analytics dashboards embedded in their site. You can embed dashboards using Experience Builder or Visualforce pages.").
2. Select the Visualforce page where you embed CRM Analytics, or create a page. See [Defining Visualforce Pages](https://help.salesforce.com/articleView?id=pages_creating.htm&language=en_US).
3. Optionally, add your page to a Visualforce tab. See [Create Visualforce Tabs](https://help.salesforce.com/articleView?id=pages_tabs_create.htm&language=en_US).
4. When you’re ready to embed a dashboard, see [Add a CRM Analytics Dashboard to a Visualforce Page](https://help.salesforce.com/apex/HTViewHelpDoc?id=bi_embed_vf.htm&language=en_US).