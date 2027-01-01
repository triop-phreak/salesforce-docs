---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7fee5a7e7c8f6b55e8625bcfb4310380bc2c61bd69884479d1054cee565f32a
title: Add a Custom Filter for Enablement Site Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_add_filter_to_products_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_add_filter_to_products_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7eada0a827d91ff2f5169f02bab9073a0b02e7ac3332bf2abf454b1a3b259b8
description: You can add custom filters for the Roles, Levels, and Products content categories that you apply to trails and modules. Making these changes can require different users to collaborate, such as an admins, content creators, and release managers.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add a Custom Filter for Enablement Site Content

You can add custom filters for the Roles, Levels, and Products content categories that you apply to trails and modules. Making these changes can require different users to collaborate, such as an admins, content creators, and release managers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7834e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">
              <ul>
                <li>Salesforce Admins</li>

                <li>Content Creators</li>

                <li>Release Managers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">To manage filters in Trailmaker Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">Manage Site Settings</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">Create Content</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">To upload content from Trailmaker Content to Trailmaker
              Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">
              <p>Create Content </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Releases</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">Manage Releases</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">To view the full release preview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7834e63 ">Preview Release</td>

          </tr>
        </tbody>
      </table>

To make a custom filter available to content creators in Trailmaker Content, add the custom filter in Trailmaker Settings.

To make a custom filter visible to learners, apply the filter to a module or trail in Trailmaker Content. Then publish the content using Trailmaker Release.

You can add up to 50 filters each to the Roles, Levels, and Products categories.

Begin in the Trailmaker Settings app, where you add the filter to the appropriate category. When you add a filter in Trailmaker Settings, the value becomes available in the corresponding category picklist in Trailmaker Content.

1. Click the avatar next to your name on your enablement site and select **Trailmaker**.
2. Click **Settings**.
3. Select the category that you want to add the filter to: Roles, Levels, or Products.
4. Click **New Filter**.
    
    ![Filters page in Trailmaker Settings, showing the New Filter button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_settings_filters_page_add_filter.png)
5. Enter a filter name. The default language for a new filter is English.
6. Optionally, add a translation for the filter name in another language.
    
    1. Click **Add Translation**.
    2. Enter the translated filter name.
    3. Select the language for the translated filter name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note Translated filters appear only for learners who select that language when they’re navigating your enablement site. Because Trailmaker is available only in English, only the English filter names appear for authors who are editing trails or modules.
7. Save your changes.
    
    The filter is now available in the corresponding category picklist in Trailmaker Content, and writers can assign the filter to modules and trails.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_important.png)
    
    Important After you create a filter, you can’t edit it or its translations. To correct or revise a filter, such as to update a product name:
    
    - Create another filter with the revised name.
    - Delete the old filter from each module and trail that it’s applied to.
    - Assign the new filter to each module and trail, and publish the content.
    - Delete the old filter from Trailmaker Settings, which also removes it from the corresponding category list in Trailmaker Content.
8. Make the filter and its translations visible on your enablement site.
    
    1. In Trailmaker Content, assign the filter to a module or trail.
    2. Add the module or trail to an unpublished release.
    3. Preview the release and view the new filter.
    4. Publish the content using Trailmaker Release.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note Filters are organized alphanumerically in Trailmaker and your enablement site. To make alphabetized filters appear in a different order, preface them with numerals. For example, to make roles such as Introductory, Proficient, and Expert appear in that specific order, preface them with numerals: 01 Introductory, 02 Proficient, 03 Expert.

After you publish the release, it can take a few minutes for the changes to take effect. When they do, users can sort content by selecting the filter from the Role, Level, or Products list on the Modules or Trails page. They can also sort search results using the filter. Trail Tracker users can create reports based on that filter.

#### See Also

- [Delete a Filter from Your Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_delete_filters_from_products_category.htm&release=264.0.0&type=5 "You can remove a filter in Trailmaker Settings. The filter is also deleted from the corresponding category picklist in Trailmaker Content. If you provided translations for the filter in other languages, those translations are also deleted.")
- [Revise Existing Content with Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_revise_content_with_tm_content.htm&release=264.0.0&type=5 "In Trailmaker Content, you can update content, correct errors, or revise metadata, such as a content title or applied filters.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")
- [Publish Content with Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_publish_content_with_tm_release.htm&release=264.0.0&type=5 "After you test, proofread, and validate your content, you can publish the release's new or changed content to your enablement site.")
- [Considerations for Languages on Your Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_language.htm&release=264.0.0&type=5 "The default language for any enablement site is English, but other languages are supported. A user can select a different language, but the extent to which content is available for any language depends on whether you’ve localized and published content for that language.")