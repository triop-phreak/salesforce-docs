---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd3ec5244e07cdc65108de2593f893ee39c8de4919c4a71c8d396159b5db5f62
title: Add Items to a Release from Trailmaker Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_add_multiple_items_to_release_from_tm_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_add_multiple_items_to_release_from_tm_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b10577a4e1a936cf5d9cfb210883a6503dc63169e69b6f0a076bb0f2eb82e88
description: You can add one or more items to a release from Trailmaker Release. Manually add items one at a time, or upload a CSV file that includes the full list of changes to process in the release. You can include up to 1,000 items in a release.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add Items to a Release from Trailmaker Release

You can add one or more items to a release from Trailmaker Release. Manually add items one at a time, or upload a CSV file that includes the full list of changes to process in the release. You can include up to 1,000 items in a release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20266e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">Release Managers</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20266e63 ">Manage Releases</td>

          </tr>
        </tbody>
      </table>

When you add content to a release from Trailmaker Release, you’re adding only each content’s manifest item, which specifies the content’s API name, type, and operation. For any content with the Upsert operation, go to Trailmaker Content, and also add the corresponding content to the release. This step ensures that the backpack for new or updated content is uploaded to the release. To learn more, review [Considerations for Managing Releases](https://help.salesforce.com/s/articleView?id=sales.mth_how_releases_work.htm&release=264.0.0&type=5 "A release specifies the list of the modules and trails that you want to publish together at the same time. You can publish a module or trail only if it’s added to a release. Before you start lining up your planned releases, review some important guidelines about how releases work in Trailmaker.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)

Tip In general, we recommend that you always use Trailmaker Content to upsert an individual item in a release. You save a few clicks, avoid potential confusion, and add the manifest item and backpack in the same action.

1. In Trailmaker Release, select a content collection from the dropdown menu.
2. On the content collection page menu, select **Unpublished Releases**.
3. Click the name of the release.
4. Click **Add Content**.
5. To add an individual item, enter the API name for the module or trail that you’re adding, and select the content type and operation.
6. To add multiple items, create a CSV file, and import its data into Trailmaker Release.
    1. Create a CSV file where the first row contains these header values.
        
        ```
        api_name,type,operation
        ```
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note To successfully import data from a CSV file, this first row is required.
    2. Add rows for the content that you want to add. For each row, include the content’s API name and type, and the operation to perform on the content.
        
        ```
        api_name,type,operation
        pure-aloe-sales-goals,module,upsert
        sell-well-at-pure-aloe,trail,upsert
        navigate-your-pure-aloe-career,trail,upsert
        pure-aloe-sales-challenges,module,archive
        pure-aloe-annual-meeting-prep,module,restore
        ```
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note To learn more about supported operations, see [Considerations for Managing Releases](https://help.salesforce.com/s/articleView?id=sales.mth_how_releases_work.htm&release=264.0.0&type=5 "A release specifies the list of the modules and trails that you want to publish together at the same time. You can publish a module or trail only if it’s added to a release. Before you start lining up your planned releases, review some important guidelines about how releases work in Trailmaker.").
    3. Click **Import**.
    4. Navigate to your CSV file, select it, and click **Open**.
7. Save your changes.
8. For any item with the Upsert operation, go to Trailmaker Content, and add the corresponding content to the release. This step ensures that the backpack for new or updated content is uploaded to the release. Complete the steps in [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.").

#### See Also

- [Considerations for Managing Releases](https://help.salesforce.com/s/articleView?id=sales.mth_how_releases_work.htm&release=264.0.0&type=5 "A release specifies the list of the modules and trails that you want to publish together at the same time. You can publish a module or trail only if it’s added to a release. Before you start lining up your planned releases, review some important guidelines about how releases work in Trailmaker.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")