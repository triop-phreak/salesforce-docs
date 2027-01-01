---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de1b43b71266ca6c3412b11870b9e450827ed84f273e4ebd3452cd3177dcf21
title: Export All Published and Archived Content from an Enablement Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_content_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_content_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51c5c30f35992c6d88ca69f72129ba38ba6d64785a3ba13f2d693e657b3bbbcb
description: To back up all content that’s been published or archived on your enablement site, you can quickly download backpacks of all published and archived trails and modules. This option is also useful when you want to transfer your content to another system.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Export All Published and Archived Content from an Enablement Site

To back up all content that’s been published or archived on your enablement site, you can quickly download backpacks of all published and archived trails and modules. This option is also useful when you want to transfer your content to another system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4209e63">User Roles and Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">
              <ul>
                <li>Salesforce Admins</li>

                <li>Content Creators</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">To export all published and archived content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4209e63 ">Manage Site Settings</td>

          </tr>
        </tbody>
      </table>

![Content Exports tab in Trailmaker Settings, showing the options to export and download your enablement site's content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/content_export.png)

1. In Trailmaker Settings, select **Content Exports** (1).
2. On the Content Exports tab, click **New Export** (2).
    
    Depending on how much content is published or archived on your enablement site, the export process can take some time to finish. To check on the export’s status, refresh the page. When the export is ready, the Status column changes to Complete.
3. From the Actions column, click **Download** (3).

Exports remain available to download for 30 days. You can begin a new export process every seven days.

The export format is a .zip file that contains the backpacks of all your published and archived content, including these artifacts.

- Any translations for your content in other supported languages
- Applied role, level, and product filters
- Any translations for your filter values in other supported languages.

You can store these backpacks in a version control system or reimport the backpacks one at a time into Trailmaker Content later. You can also use the backpacks to transfer content to other systems.

#### See Also

- [Backpacks for Trails and Modules](https://help.salesforce.com/s/articleView?id=sales.mth_backpacks_on_mytrailhead.htm&release=264.0.0&type=5 "A backpack is a ZIP file that contains your content’s source files that you can download, back up, or upload. An individual backpack can be up to 50 MB. You can download a backpack for content that’s in your local Trailmaker Content workspace, or download a backpack for content published from Trailmaker Release.")
- [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.")
- [Translate Enablement Site Content to Other Languages](https://help.salesforce.com/s/articleView?id=sales.mth_localize_your_content.htm&release=264.0.0&type=5 "Learners can select a different language for viewing your enablement site. To provide localized versions of your learning content for supported languages, work with a localization team or vendor.")
- [Add a Custom Filter for Enablement Site Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_filter_to_products_category.htm&release=264.0.0&type=5 "You can add custom filters for the Roles, Levels, and Products content categories that you apply to trails and modules. Making these changes can require different users to collaborate, such as an admins, content creators, and release managers.")