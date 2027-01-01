---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ed933d8bb001cc30cea6aa980aa4166d88d9881f05eb4e246ea5d1b99dea52d
title: Unpublish Content from CMS Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/community_managed_content_unpublishing_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_unpublishing_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56afdc025c2da8a25aea76a999f385c03a392ede617762acaf11505d2d59f419
description: Remove content from published destinations and make it unavailable for use in CMS channels with manual unpublishing.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Unpublish Content from CMS Channels

Remove content from published destinations and make it unavailable for use in CMS channels with manual unpublishing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2308e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2308e69 ">To create, edit, or clone content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2308e69 ">Any CMS workspace contributor role</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2308e69 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2308e69 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2308e69 ">To tag or untag content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2308e69 ">
              <p>View Content Taxonomy</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
        </tbody>
      </table>

In a CMS workspace, unpublishing content archives the content item. In an enhanced CMS workspace, unpublishing content returns the content to Draft status.

In both kinds of workspaces, an unpublished content item is unavailable in your channels. The content no longer appears in your site and is unavailable for use in any components in Experience Builder. If the content was used in a CMS Single Item component instead of a collection, the component appears as a blank space or with an error message on your site. If it’s part of a collection, the content no longer appears as part of the collection results.

Assess the impact to your users before unpublishing the content. For the best user experience, remove the component from your site or replace the content before you unpublish it.

The procedure to unpublish content in a CMS workspace is different from the procedure to unpublish content in an enhanced CMS workspace.

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app (previously named Salesforce CMS).
2. To unpublish content in a CMS workspace, follow these steps.
    1. Open the CMS workspace.
    2. To open the content detail page, click the title of the content item.
    3. Click **Unpublish**.
3. To unpublish content in an enhanced CMS workspace, follow these steps.
    1. Open the enhanced CMS workspace.
    2. To open the content detail page, click the content title. Or, to open the CMS content editor, click **![down arrow image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_down_arrow.png)**, and then select **Edit** from the row-level actions.
    3. Click **Unpublish**.
    4. Select translation variants and referenced content to unpublish at the same time.
    5. Select **Unpublish Now**.

#### See Also

- [Create Content Publication Schedules in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_schedule_create.htm&release=264.0.0&type=5 "Publish and unpublish Salesforce CMS content at designated dates and times.")