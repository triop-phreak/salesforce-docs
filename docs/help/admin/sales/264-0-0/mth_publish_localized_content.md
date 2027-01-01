---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59670f1b68084848e3892595d1d962f761d7fc8de50350209781721ea182db23
title: Preview and Publish Localized Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_publish_localized_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_publish_localized_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78e815b9c38feb10c7cc4400d8828b24bfc313ebff07856a7e6a5952b7f33368
description: After you receive the localized backpack and confirm that the appropriate updates are complete, set up a release and preview the translated content. Then, publish the release.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Preview and Publish Localized Content

After you receive the localized backpack and confirm that the appropriate updates are complete, set up a release and preview the translated content. Then, publish the release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24531e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">
              <ul>
                <li>Release Managers</li>

                <li>Localization Team or Vendor</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">Create Content</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">To upload content from Trailmaker Content to Trailmaker
              Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">
              <p>Create Content </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Releases</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">Manage Releases</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">To view the full release preview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24531e63 ">Preview Release</td>

          </tr>
        </tbody>
      </table>

1. In your Trailmaker Content workspace, import the backpack that contains the source language and localized files.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note After you upload the backpack, Trailmaker Content shows the content only in the source language. You don’t see the translated files. If you preview the content from Trailmaker Content, only the source language is available. But don’t worry. When you add the backpack to a release, the translated content is included.
2. In Trailmaker Content, add the content to an unpublished release by completing the steps in [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.").
    
    This action adds the manifest item and backpack—which contains the source language and localized files—to the release.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note Translated content is published to the same content collection as the source language content.
3. Preview the release by completing the steps in [Preview a Release in Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_preview_content_on_mytrailhead.htm&release=264.0.0&type=5 "Your content stakeholders can preview all the new or changed trails and modules that you plan to publish in a release. The full release preview shows new or changed content in the context of all published content in your company’s enablement site. Only users with the appropriate permission can access the full release preview.").
4. In the release preview, find the content that was translated, and select the appropriate language from the footer of the page.
5. Optionally, share the preview URL with subject matter experts (SMEs) from the regions that the content was localized for. For example, to validate that correct translations appear when selecting Japanese or Portuguese (Brazil), find SMEs from those regions to perform quality assurance testing.
6. After you confirm that the localized content is correct, publish the release by completing the steps in [Publish Content with Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_publish_content_with_tm_release.htm&release=264.0.0&type=5 "After you test, proofread, and validate your content, you can publish the release's new or changed content to your enablement site.").

Now, a user can view the translated content by selecting the appropriate language from the Language picklist in the footer of any enablement site page.

#### See Also

- [Allow Learners to Access Enablement Site Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions.htm&release=264.0.0&type=5 "Ensure that learners can access only the trails and modules that are relevant to their disciplines or job requirements. Create content collections for your different audiences, and then use permission sets to enable access to specific content collections. Only learners with permission to access a particular content collection can view and complete the trails and modules included in the collection.")
- [Guidelines for Localizing Files in a Backpack](https://help.salesforce.com/s/articleView?id=sales.mth_localize_files.htm&release=264.0.0&type=5 "Your localization team or vendor can localize only certain trail, module, unit, and quiz information in your backpack’s files.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")
- [Publish Content with Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_publish_content_with_tm_release.htm&release=264.0.0&type=5 "After you test, proofread, and validate your content, you can publish the release's new or changed content to your enablement site.")
- [Troubleshoot Localized Content That Appears in the Wrong Language](https://help.salesforce.com/s/articleView?id=sales.mth_why_is_localized_content_in_wrong_language.htm&release=264.0.0&type=5 "Did you localize enablement site content for a particular language and a user selected that language, but the content still appears in the source language? Most likely, the number of units in a module differs between the source and localized files. When content isn’t available for a selected language, an enablement site falls back to the source language. To resolve this issue, work with your localization team or vendor to correct the number of units in a module in the localized files.")