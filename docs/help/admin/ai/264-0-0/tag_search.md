---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3667e93c442783dd7840f7009c00e47ec7abbe163dc76f27e9562b341f7e783
title: Find Records Using Salesforce Classic Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/tag_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.tag_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3222061096f6ae6e6a9a5b3393cf2033a9235d8ab510274359f11ae82b3e37df
description: From the Tags page, you can view, browse, search tags, find records with tags, and modify or remove tags. You can also view the number and use of personal tags.
products:
  - Cross Cloud
release: "264"
---
# Find Records Using Salesforce Classic Tags

From the Tags page, you can view, browse, search tags, find records with tags, and modify or remove tags. You can also view the number and use of personal tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41736e67">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41736e67 ">To rename or delete public tags:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41736e67 ">Tag Manager</td>

        </tr>
      </tbody>
    </table>

To access the Tags page, select the name of any tag on a detail page. If your administrator added tags to the sidebar, select **Tags** in the sidebar.

From this page, you can:

- [View and Browse Tags](https://help.salesforce.com/s/articleView?id=ai.tag_search.htm&release=264.0.0&type=5)
- [Find Records with Tags](https://help.salesforce.com/s/articleView?id=ai.tag_search.htm&release=264.0.0&type=5)
- [Search Tags](https://help.salesforce.com/s/articleView?id=ai.tag_search.htm&release=264.0.0&type=5)
- [Rename and Delete Tags](https://help.salesforce.com/s/articleView?id=ai.tag_search.htm&release=264.0.0&type=5)
- [Review Personal Tag Statistics](https://help.salesforce.com/s/articleView?id=ai.tag_search.htm&release=264.0.0&type=5)

## View and Browse Tags

Use the Personal Tags and Public Tags checkboxes to limit or expand your view. Because personal tags are private, you can only see the personal tags that you’ve defined. You can see all public tags that are defined in your organization.

Click a letter at the top of the tag browsing area to view only tags that begin with that letter or click **Next Page** or **Previous Page**.

By default, tags are listed in alphabetical order. From the Sort picklist, arrange how to view tags. To sort tags by the number of tagged records, select **By Number of Uses**. To sort tags by how recently they were added to a record, choose **By Most Recently Used**.

## Find Records with Tags

Click a tag to see the list of records organized by object. The number of records associated with the tag is displayed next to the tag. You can narrow your results further by clicking more tags. When more than one tag is selected, only records that match all selected tags are displayed in the list of results. Click **\[X\]** next to a tag to deselect it and remove it from the filter. Click **Clear Selected Tag(s)** to deselect all tags and start over.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note

- When you select a tag on the page, the number of records with a particular tag can sometimes be greater than the number of records shown. This situation occurs if you tag a record and then lose permission to view it because sharing permissions change. If you don’t have access to a record with one or more public tags, the record isn’t be listed.
- Search results and the Tags page don’t display custom objects without an associated tab, even if tags are enabled for the custom object.

You can customize columns and filter the search results.

## Search Tags

Enter terms in the Search Tags text box and click **Search**. Only tags that meet your search criteria are listed in the tag browsing area. You can then click any tag to view records associated with that tag.

Search strings must include at least two characters and can include wildcards and operators.

The most recent search result is saved in the tag browsing area next to the alphabet at the top of the page. Click the search string to return to your results.

## Rename and Delete Tags

- To rename a tag, hover over the tag and select **Rename** from the dropdown list that appears around the tag. Enter a new name for the tag in the text box that appears and click **Save**.
- To delete a tag, hover over the tag and select **Delete** from the dropdown list that appears around the tag. The tag is removed from every record in your organization and is placed in the Recycle Bin.
    
    If you restore a tag from the Recycle Bin, it’s automatically reassociated with the records from which it was removed. For more information, see [View, Restore, and Manage the Recycle Bin in Salesforce Classic](https://help.salesforce.com/articleView?id=xcloud.home_delete.htm&type=5&language=en_US).

You can rename or delete any personal tag, but you must have the “Tag Manager” permission to rename or delete a public tag.

## Review Personal Tag Statistics

Click **Personal Tag Usage** on the right side. This page displays your current number of unique personal tags and personal tag applications. You can have a maximum of:

- 500 unique personal tags
- 5,000 instances of personal tags applied to records

If you’re approaching your personal tag limits, consider merging similar tags into a single tag. For example, if you have tags for Bicycling, Cycling, and Biking, rename Cycling and Biking to Bicycling to reduce the number of unique personal tags.

To reduce the number of instances of tags applied to records, delete personal tags that you no longer use.