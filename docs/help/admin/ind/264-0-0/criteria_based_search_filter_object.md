---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dedb3c073656756e45bc7291f2ed6566774ac99c90470ec6f4cf587558798e82
title: Configure a Searchable Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4763d91556e108d40ca36e5a0cba015020b3ecdd85e69f4b1e97d9290dd47858
description: Use a searchable object to convert disparate pieces of data into a single searchable format. You can select a Data Processing Engine definition to transform the pieces of information across multiple objects and fields and populate the searchable object with the consolidated data. You can also map fields from source objects to fields on the searchable object to create picklists and hyperlinks that improve the search experience.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure a Searchable Object

Use a searchable object to convert disparate pieces of data into a single searchable format. You can select a Data Processing Engine definition to transform the pieces of information across multiple objects and fields and populate the searchable object with the consolidated data. You can also map fields from source objects to fields on the searchable object to create picklists and hyperlinks that improve the search experience.

### Required Editions

Alternatively, clone a predefined configuration template as a starting point. See [Use a Configuration Template](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use_a_configuration_template.htm&release=264.0.0&type=5 "Get started quickly by cloning a predefined configuration template instead of building a search, data sync, or action configuration from scratch.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2514e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2514e81 ">To configure the searchable object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2514e81 ">Use Criteria-Based Search and Filter system permission</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note For Criteria-Based Search and Filter (CBSF), only a limited number of standard objects are available as searchable objects, depending on the licenses available in the org. To know which standard objects are supported for CBSF in your cloud, such as Automotive, Health, or Manufacturing cloud, see the specific cloud’s documentation.

## Define Basic Details

You can use a searchable object configuration for multiple search criteria configuration records.

1. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
2. On the Searchable Object Configuration tab, click **New**.
3. Enter a name for the configuration.
    
    The API Name field is automatically populated.
4. For Searchable Object, search for and select a standard or custom object.
    
    The object should have all the fields from other objects that you want to use as search criteria, result display columns, and aggregation criteria.
5. Enter a description.
6. For Data Synchronization Job, search for and select an active Data Processing Engine definition.
    
    If you’re using a different mechanism to sync data in the searchable object, leave this field blank.
7. Click **Save**.

## Set Up Criteria Field Mappings

Create Criteria Field Mappings to map picklist-type fields on source objects to text-type fields on the searchable object. The text-type field inherits the default picklist values on a source object. Users can simply select a picklist value as a search criteria rather than typing in the exact value.

If you’re mapping custom picklists, first create the corresponding text-type fields on the searchable object.

1. On the Searchable Object Configuration tab, click a record.
2. In the Criteria Field Mapping section, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/criteria_based_search_filter/images/cbsf_edit_icon.png).
3. Select one or more source objects.
4. For all Searchable Object Field rows that show fields that don’t require picklists, select **Do not map** in the Source Object column.
5. For each row that shows fields that require picklists, select a source object.
    
    The options that you see depend on the source objects that you selected.
6. Select the source object field that you want to use for mapping.
7. Click **Save**.
    
    The mappings are applied to all searchable criteria configurations that use the same searchable object configuration.

## Set Up Filter Field Display Formats

Select alternative display formats for filter fields. For example, display a text field as a picklist so users can simply select a picklist value in that filter field rather than typing in the exact value.

1. On the Searchable Object Configuration tab, click a record.
2. In the Filter Field Display Format section, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/criteria_based_search_filter/images/cbsf_edit_icon.png).
3. For each Searchable Object Field row that requires an alternative display format, select the display type to use in filter criteria.
4. Click Save.
    
    The display types are applied to all search criteria configurations that use the same searchable object configuration.

## Set Up Result Field Mappings for Search Result Lists

Create Result Field Mappings to convert text-type fields on the searchable object into lookup-type fields. The record names in the search result list are then converted from plain text to hyperlinks. Users can click the hyperlink for a record name in the search results list view to navigate to the relevant record pages.

1. On the Searchable Object Configuration tab, click a record.
2. In the Result Field Mapping section, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/criteria_based_search_filter/images/cbsf_edit_icon.png).
3. For each row that shows search result fields that aren’t lookups, select **Do not map** in the Source Object column.
4. For all Searchable Object Field rows that show lookup fields that are used in search results, select the searchable object as the source object.
5. For Source Object Field, select the lookup-type field to use for mapping.
    
    Only ID fields from a searchable object are available as options.
6. Click **Save**.
    
    The mappings are applied to all searchable criteria configurations that use the same searchable object configuration.

## Set Up Filter Field Parsing

Select text area filter fields with pipe-separated values to parse. Criteria-Based Search and Filter performs special processing so that users can group and aggregate or filter search results by these fields.

1. On the Searchable Object Configuration tab, click a record.
2. In the Result Field Mapping section, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/criteria_based_search_filter/images/cbsf_edit_icon.png).
3. Move text area fields to parse from the Available Fields list to the Selected Fields list.
4. Click Save.
    
    The parsing is applied to all search criteria configurations that use the same searchable object configuration.