---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffc692a966084ece8adb45313ca2902e939364b8310d80f9007340c53a10afdc
title: Use Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 816ba55ceb3895db3a4b2cf1164b2c6014825cf63a673560535d70d1f32e4e70
description: Get visibility into complex sets of data, such as inventory and aggregated customer information. Search for records using multiple criteria or any part of a word, filter the results, view results on a map, and take actions on the records that match your criteria. CBSF provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Criteria-Based Search and Filter

Get visibility into complex sets of data, such as inventory and aggregated customer information. Search for records using multiple criteria or any part of a word, filter the results, view results on a map, and take actions on the records that match your criteria. CBSF provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2127e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2127e74 ">To use criteria-based search and filter:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2127e74 ">Use Criteria-Based Search and Filter system permission</td>

            </tr>
          </tbody>
        </table>

Your search experience is defined by your admin. To search and filter additional fields, see different field values, show a map, or take additional actions on search results, contact your admin.

## Apply Criteria to Find Searchable Records

Use a combination of text, picklist, and location fields to search for records using the Criteria-Based Search and Filter component.

1. Open the page that has the Criteria-Based Search and Filter component.
2. In the Search Criteria section, specify values for the fields.
    
    The fields available as criteria depend on the search criteria configuration set up by the admin. For picklist fields, the values available for selection depend on the criteria field mappings configured by the admin.
3. To limit the search within a specific geographic area, use the Relative Location and Maximum Distance Range fields, if they’re available.
4. Click **Search**.
5. To start a new search, click **Clear Selection**.

## Search Records Using Any Word

Search records using any part of a word, even non sequential terms, making it easier to locate inventory records, product batches, or parts even if your search input is incomplete or partial. Any Word Search is enabled by default in all orgs. You can disable this feature if needed using the Any Word Search option in the Criteria-Based Search and Filter setup.

1. Open the page that has the Criteria-Based Search and Filter component.
2. In the Search Criteria section, specify values for the fields. For example, enter ‘compa’ or ‘com’.
    
    The fields available as criteria depend on the search criteria configuration set up by the admin.
3. Click **Search**.

The search returns the records containing the search term such as ‘Compactor’.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note A minimum of three characters is required to perform a search.

## Review and Filter the Results

To focus on search results that are most relevant, apply filters. Depending on your search criteria configuration, you can either group the records and then view the aggregated data for each group. Or you can filter results by values in one or more fields. In search results, you can click a record name to see the details.

1. Review the records in the Search Results section and click record hyperlinks to view details.
2. For Grouping and Aggregation Criteria, select a field to filter the results. Or enter values in one or more filter fields, and then click **Apply**.
3. To see more results, scroll down.

The top most field configured by your admin determines the sort order when the initial results are displayed and when you modify the search filters but you don't select a sort option. The list is in ascending order only. When you select multiple sort options, the order in which the admin has selected the fields during configuration determines the order of the results (not the order you select). If the results aren’t what you’re expecting, contact your admin and ask if the searchable object is up to date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note

- Date-time fields appear in your local timezone using standard Salesforce formatting.
- Currency fields display symbols instead of currency codes.
- You can view the Last Refreshed Date for search results to see when the data was last updated. This timestamp is updated through the Data Processing Engine (DPE). So when configuring the searchable object, ensure to link the DPE that populates the searchable object to the Data Synchronization Job field.

## Select All Records for Bulk Actions

When you need to perform actions on all search results, use the Select All feature to quickly select records across multiple pages without manually checking each box.

1. In the **Search Results** section, check the checkbox in the header row to select all currently loaded records.
2. A banner appears with the total number of matching records and a link to select them all — for example, "250 results found that satisfy the search criteria. Select all 250." If your search returns more than 2,000 records, the banner instead reads "First 2000 of many results. Refine your search to narrow the list. Select all 2000."
3. Click the **Select all \[number\]** link in the banner to select every matching record (up to 2,000 records).
4. The banner updates to confirm the selection — for example, "All 250 results selected," or "First 2000 of many results are selected in this list" if the selection is capped at 2,000 — and shows a **Clear Selection** link.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note

- If you manually deselect individual records after selecting all, the banner reverts to the "**Select all**" prompt, and the live selected-record count next to the search results count (for example, "1999 selected") updates to reflect your current selection.
- When you load more results by scrolling, newly loaded records are automatically selected if **Select All** is active, unless you previously deselected them.
- If **Maximum Selection** is configured for the search in a screen flow, the "**Select all**" option in the banner is automatically disabled.

## Show Results in a Map

Visualize search results in an interactive map.

1. Above the records in the Search Results section, click **Show Map**.
2. Pan and zoom in or out to find the most suitable resource based on location. To view essential information about a search result on the map, click a map marker.
3. To switch back to a filter view, click **Hide Map**.

## Take Actions on Records

After you filter records, select one or more records and apply bulk actions such as flow-based or Lightning Web Component-based actions.

### Select Individual Records

- Check the boxes beside specific search result records.
- Select an action from the action menu in the Search Results header.

### Select All Records

- Check the checkbox in the header row to select all currently loaded records.
- In the banner that appears, click the **Select all \[number\]** link to include all matching search results (up to 2,000 records).
- Review the selected-record count shown next to the search results count (for example, "2000 selected").
- Select an action from the action menu in the **Search Results** header.

The action name depends on how your admin configured the Search Action Configuration record. After the action completes, you can adjust your selection and take another action as needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note

- Use the live count next to the search results count to monitor how many records you've selected.
- If you need to start over, click **Clear Selection** in the banner.
- For large result sets, selecting all records allows you to perform bulk operations without manually selecting records page by page.