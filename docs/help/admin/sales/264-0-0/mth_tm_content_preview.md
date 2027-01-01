---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c77d664b4165ef400f725dc0c080ee5fe1ef73c6c45dbd5faff1e907ccc6dd38
title: Preview a Module in Trailmaker Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_tm_content_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dc88db3555ebd0b4e965605fe404d6e1b1853fb8634e2ef032f45d972ff81f7
description: Preview a module and units that you’re working on in your local Trailmaker Content workspace, and share the preview with collaborators. This preview provides an opportunity for content creators and collaborators to review formatted content before it’s added to a release. The preview is read-only, limited to one module, and isn’t available for a trail.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Preview a Module in Trailmaker Content

Preview a module and units that you’re working on in your local Trailmaker Content workspace, and share the preview with collaborators. This preview provides an opportunity for content creators and collaborators to review formatted content before it’s added to a release. The preview is read-only, limited to one module, and isn’t available for a trail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6334e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">Content Creators</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">To launch a preview from Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e63 ">Create Content</td>

          </tr>
        </tbody>
      </table>

You can preview content from Trailmaker Content and Trailmaker Release. What's the difference?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6334e133">Preview Context</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6334e136">What's Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6334e139">Who Can Access It</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Preview Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e133 ">Trailmaker Content</td>

            <td data-label="What's Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e136 ">Preview a module that’s in your local workspace. The preview is limited to the
              current module and its units, and shows only the source language, not any localized
              content that’s included in the module’s backpack. This preview isn’t available for a
              trail.</td>

            <td data-label="Who Can Access It" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e139 ">
              <ul>
                <li>Only a user with the Create Content permission can launch the preview and
                  share the URL.</li>

                <li>Anyone who receives the URL can view the preview—no extra permissions
                  required.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Preview Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e133 ">Trailmaker Release</td>

            <td data-label="What's Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e136 ">
              <p>Preview a full release that’s created for a particular content collection. This
                preview shows:</p>
              <ul>
                <li>All the content that’s currently published in the content collection where the
                  release is created</li>
                <li>New or changed content, including trails, being processed as part of the
                  release</li>
                <li>Content that’s been localized for other supported languages.</li>
              </ul>
            </td>

            <td data-label="Who Can Access It" class="slds-cell-wrap" style="vertical-align:top;" headers="d6334e139 ">Only users with the Preview Release permission can access the full release
              preview URL.</td>

          </tr>
        </tbody>
      </table>

For information about the full release preview, see [Preview a Release in Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_preview_content_on_mytrailhead.htm&release=264.0.0&type=5 "Your content stakeholders can preview all the new or changed trails and modules that you plan to publish in a release. The full release preview shows new or changed content in the context of all published content in your company’s enablement site. Only users with the appropriate permission can access the full release preview.").

To launch and share a preview in Trailmaker Content:

1. In the Trailmaker Content workspace, click the module title, or select **Edit** from the module’s Actions menu.
2. On the module or unit page, click **Preview**.
    
    ![Module page in Trailmaker Content, showing the Preview button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_module_preview.png)
3. To share the preview with collaborators, click **Share Preview** in the preview banner.
    
    ![Module preview from Trailmaker Content, showing the Share Preview option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_preview_share.png)
4. In the Share preview window, enable sharing.
    
    ![The Share Preview window, showing the options to toggle sharing and copy the preview link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_preview_share_window.png)
    
    1. Toggle Link Sharing on (1). Sharing is disabled by default.
    2. To copy the preview link, click **Copy** (2).
    3. Click **Done**.
5. Paste the preview link in an email, Slack message, or other direct message to collaborators.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note The person that you share the preview link with doesn’t require any specific Salesforce or enablement site permissions. When they follow your preview link, they don’t log in to view the content. Although your enablement site is private and requires users to authenticate, the preview link is public. Anyone can potentially access the module and any of its units. Use caution when you share the preview link with others.

The content preview is read-only. You can view quizzes and see the correct answers, but you can’t complete the quiz like you can in the full release preview.

The preview is available only in English, and it doesn’t support selecting other languages.

The preview link expires after 30 days of inactivity, which is defined as:

- No one has visited the preview link for 30 days after it was created.
- The person who shared the preview hasn’t modified the module or its units in Trailmaker Content for 30 days after the preview was created.

To disable sharing so that the preview is visible only to you, toggle Link Sharing off. You can always re-enable sharing later. If a collaborator tries to visit a preview link that’s been disabled, they receive an error.

#### See Also

- [Preview a Release in Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_preview_content_on_mytrailhead.htm&release=264.0.0&type=5 "Your content stakeholders can preview all the new or changed trails and modules that you plan to publish in a release. The full release preview shows new or changed content in the context of all published content in your company’s enablement site. Only users with the appropriate permission can access the full release preview.")
- [Translate Enablement Site Content to Other Languages](https://help.salesforce.com/s/articleView?id=sales.mth_localize_your_content.htm&release=264.0.0&type=5 "Learners can select a different language for viewing your enablement site. To provide localized versions of your learning content for supported languages, work with a localization team or vendor.")