---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76b9032117234da0ad5ae498cbb780fdbea2dda1dd9210d4b797f612872c6ba5
title: Add Filters to a Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_filters_to_a_data_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_filters_to_a_data_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01f45d2c22efbdb603708cc989a67d62a902488d01cafc98da29df3abd8cbf3b
description: Use filters on the data lake object (DLO) field attributes to view region-specific or brand-specific data. Add the same DLO to multiple data spaces with different filters to segregate data.
products:
  - Data 360
release: "264"
---
# Add Filters to a Data Lake Object

Use filters on the data lake object (DLO) field attributes to view region-specific or brand-specific data. Add the same DLO to multiple data spaces with different filters to segregate data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d173217e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173217e61 ">To add filters to data lake objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173217e61 ">
              <p>Permission set:</p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Spaces tab.
2. Select a data space.
3. From the dropdown next to a DLO, select **Set Filters**.
4. Click **Add Filter**.
5. Select an object, column, and operator, and enter a value to filter on. Nested operators aren’t supported. Add filters only on non-key qualifier text fields.
    
    The available operators depend on the data type:
    
    - Text: EQUALS, NOT EQUALS, IN, NOT IN, CONTAINS ANY
    - Number: EQUALS, NOT EQUALS, IN, NOT IN, GREATER THAN, LESS THAN
    - Date/DateTime: GREATER THAN, LESS THAN, LAST NUMBER OF DAYS
    - Boolean: EQUALS, NOT EQUALS
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The CONTAINS ANY operator accepts multiple comma-separated values to identify partial or multiple matches. The resulting data includes only records where the field matches the full value or any individual token obtained after splitting the input by commas. Spaces are treated as literals. For example, a filter for `Biohealth, Systems` specifically searches for those exact strings, including any leading or trailing spaces.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note When you select a value in a DateTime field, the value saves in your Salesforce org's time zone, not converted to GMT. For instance, a selection of '2025-09-09 7:30 PM' in a GMT-7:30 time zone saves as '2025-09-09 19:30', not '2025-09-10 03:00' (GMT).
    
    ![Set Filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_add_filter_to_a_data_space.png)
    
    Filters don’t affect the total record count of a DLO and data stream.
6. Click **Add**, and then click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

You have a Sales org with contacts from different regions connected to Data 360, and the contact DLOs are ingested with all the contacts. To segregate the contacts, you create region-specific data spaces, such as Region 1 and Region 2, and associate the contact DLOs to these data spaces by adding two different filters. For both filters, select **Region** for the column and **EQUALS** for the operator. Enter Region 1 as the value for the first filter and Region 2 as the value for the second.

#### See Also

- [_Salesforce Help_: Fully Qualified Keys](https://help.salesforce.com/s/articleView?id=data.c360_a_fully_qualified_keys.htm&release=264.0.0&type=5 "Use Fully Qualified Keys (FQK) to avoid key conflicts when data from different sources are harmonized in the Data 360 data model.")