---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63c8c37e8130578d0dee55122255a2389de528d70c6da78a987ec34760da907f
title: Update Search Indexes for the CMS Base Data Kit to Include Multilingual Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_base_data_kit_search_indexes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_search_indexes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07e4d38d01e20bbbb43b4973cf19f6c5782459b278687bb4d91989ff04d077af
description: Update the search indexes associated with the CMS Base data kit so that they include multilingual CMS content. The search indexes enable AI agents to use semantic search for content in multiple languages. To update the search indexes, delete them and then reenable the search indexes setting on the CMS Base Data Kit page in Setup.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Update Search Indexes for the CMS Base Data Kit to Include Multilingual Content

Update the search indexes associated with the CMS Base data kit so that they include multilingual CMS content. The search indexes enable AI agents to use semantic search for content in multiple languages. To update the search indexes, delete them and then reenable the search indexes setting on the CMS Base Data Kit page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9231e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9231e69 ">To delete a search index:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9231e69 ">Data Cloud Architect permission set </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_important.png)

Important Complete these steps only if you deployed the CMS Base data kit and enabled search indexes before November 2026.

If you’re deploying the CMS Base data kit and enabling search indexes for the first time, follow only the instructions in [Deploy and Set Up the CMS Base Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_setup.htm&release=264.0.0&type=5 "Deploy and configure the CMS Base data kit to support semantic and AI-powered search. Deploy the data kit in a specific data space, and then configure settings, such as transform frequency and search indexes. Data 360 ingests content metadata from Salesforce CMS to power these AI-driven search experiences."). After you complete this setup, the search indexes automatically include multilingual content.

## Delete the Electronic\_Media\_Sfdc Search Index

1. From the App Launcher, open Data Cloud.
2. Click **More** and select **Search Indexes**.
3. Open the **All Search Indexes** list view and find the `Electronic_Media_Sfdc` search index.
4. Open the row-level actions dropdown list for the search index and select **Delete**. Then click **Delete** again.

## Uninstall the CMS Base Search Data Kit

To delete the ContentTaxonomyTerm\_Expnd\_Sfdc search index, uninstall the CMS Base Search data kit.

1. From Setup, in the Quick Find box, enter Data Kits and select **Data Kits**.
2. From the All list view, find and open the **CMS Base Search** data kit.
3. Open the dropdown menu and select **Undeploy**.
4. Select the default data space and click **Undeploy**.

When you uninstall this data kit, Salesforce automatically deletes the `ContentTaxonomyTerm_Expnd_Sfdc` search index.

## Reenable Search Indexes

Build updated search indexes that include multilingual CMS content and enable AI-powered semantic search for multilingual content.

1. From Setup, in the Quick Find box, search for and select **CMS Base Data Kit**.
2. In the After You Deploy section, under Advanced Settings, turn on Search Indexes.
3. Save your changes.

When you save your changes, Salesforce deploys the CMS Base Search data kit and installs updated search indexes that include multilingual CMS content.