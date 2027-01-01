---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e80fa8063d37900741b7b26d1db7ebb57af5442b544153d6c7c9c3b9e2bec92
title: Sort List Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_sorting_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_sorting_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82225d8230829569f2bc07047c60abdc065a95c18094c17af8427a47da088deb
description: A list view is a filtered list of one object’s records, but even after filtering, there are sometimes so many records in the list that it’s a challenge to find what you need. To understand and navigate your records more easily, apply sorting to your list views. You can sort any list view by 1 field column, and in Lightning Experience, you can sort a list view by up to 5 columns. Sorting is alphanumeric.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Sort List Views

A list view is a filtered list of one object’s records, but even after filtering, there are sometimes so many records in the list that it’s a challenge to find what you need. To understand and navigate your records more easily, apply sorting to your list views. You can sort any list view by 1 field column, and in Lightning Experience, you can sort a list view by up to 5 columns. Sorting is alphanumeric.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26669e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26669e36 ">To sort a list view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26669e36 ">Read on the records in the list</td>

          </tr>
        </tbody>
      </table>

## Sort a List View by a Single Column

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

1. Open the list view.
2. Click the header of the field column that you want to sort by.
    
    An arrow at the top of the column indicates how the list is sorted: from the column’s first record (![Up sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/arrowup_120.png)) or from its last (![Down sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/arrowdown_120.png)).

## Sort a List View by Multiple Columns

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong> and <strong>Pro Suite</strong></td></tr></tbody></table>

1. Open the list view.
2. Click ![Column sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/multisort_120.png).
3. Select up to five columns in the order you want Salesforce to sort by and whether to sort in ascending order or descending order for each column.
    
    Your list view is sorted first by the top column you select in the Column Sort window, then by the second column, and so on. For example, let's say that your selections sort by Last Activity, then by Phone, and then by Account Name. If you change your mind about the sort order and you want to sort by Last Activity, then by Account Name, and then by Phone, click ![Up arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/arrowup_120.png) next to the Account Name column. The Account Name column moves above the Phone column in the sort order.
    
    ![Change column sort order](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/sort_list_views_reorder.png)
4. Click **Apply**.
    
    Your list view refreshes with the new sort order applied. An arrow at the top of each column that you sorted by indicates how that column is sorted: from its first record (![Up sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/arrowup_120.png)) or from its last (![Down sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/arrowdown_120.png)). To reverse the sort order of a column, click that column's header.

To switch back to sorting by a single column, click the header of a column that isn't included in the multiple column sort. To return to the default sort order, click ![List view controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/resources-global/_corporate/images/gear.png) and then select **Reset Column Sorting**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Sort by multiple columns is supported for list views on object home pages. Other types of list views, such as record lists in Experience Cloud sites, can’t be sorted by multiple columns. You can sort by multiple columns only on list views for objects that render with Lightning Web Components (LWC). If you don’t see ![Column sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/multisort_120.png), then sort by multiple columns isn’t supported for that list view.