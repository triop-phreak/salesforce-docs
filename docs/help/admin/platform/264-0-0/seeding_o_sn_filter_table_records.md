---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4773c8af68daf8df72b658484a36f9e0940214fb613efc4b44ba8b5a81c81cff
title: Filter ServiceNow Records for Seeding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_filter_table_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_filter_table_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac6c96be980a058068ee85b601c9690474a36720929b4ee07243df6642700fd7
description: Limit the records used for seeding to control which data is copied. Filtering object records helps make seeding more efficient and relevant for its specific purpose, such as testing. Strategic filtering prevents the inclusion of unnecessary or problematic data, such as redundant child objects or unconverted leads, which maintains data integrity.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Filter ServiceNow Records for Seeding

Limit the records used for seeding to control which data is copied. Filtering object records helps make seeding more efficient and relevant for its specific purpose, such as testing. Strategic filtering prevents the inclusion of unnecessary or problematic data, such as redundant child objects or unconverted leads, which maintains data integrity.

For purposes of seeding, you can filter a table's records by defining any combination of the following filtering criteria:

- Column(s), for example, Follow up
- Date(s), for example, Due date

## Filtering Records by Columns

You can define search criteria for each of the tables that are either roots or children of other nodes. You can add multiple filters to the criteria. There is an implicit AND between various filters in a group and an explicit OR between filter groups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note A filter group is a filtering statement, which can be either a simple filtering statement or a compound filtering statement.

Converted Leads cannot be seeded. To exclude Converted Leads from the seeding template, define the filter group (1st field) Converted (2nd field) equal to (3rd field-toggle) No.

In the Filter records by fields section, define a filter group:

1. In the 1st field, filter or scroll to select the desired table.
2. From the 2nd field drop-down list, select an operator.
3. In the 3rd field, select/enter/paste either a single value or multiple values, as applicable to the selected operator in the 2nd field.
    
    You must comma-separate multiple values pasted/entered in this field.
4. As necessary, click the plus icon to create additional AND conditions in the filter group, thereby creating a compound filtering statement.
5. As necessary, click Add OR to add another filter group.
    
    Click the plus icon to create additional AND conditions in this filter group. and repeat to add more tables.
6. Use the filter type to filter for a list of values on a specific column.
7. Click Save.

## Filter Records by Date

You can filter your search according to a specific time classification. In the Filters dialog > Filter records by fields section, define a filter group.

1. In the 1st field of the filter group, select a date-related field. For example, Due Date.
2. From the 2nd field drop-down menu, select the time frame.
3. In the 3rd field, enter the number relevant to your search.
4. From the 4th field drop-down menu, select the time classification.
5. As necessary, click Add to create additional AND conditions in the filter group, thereby creating a compound filtering statement.
6. As necessary, click Add OR to add another filter group. Click Add to create additional AND conditions in this filter group.
7. Click Save.

## Preview Table Record Samples

You can view a sample of an table's records that would be seeded.

1. For a Nodes template displayed in the Template Builder tab, select or hover over a table node containing records, whether in the Roots panel, the Parents panel, or the Children panel, and click the three dots.
2. In the displayed context menu, select Preview records.
    
    A window opens containing a table that presents a sample of the table's records that would be seeded.
    
    - The window's table format presents table records in rows and table columns in columns.
    - The window's table format presents table records in rows and table columns in columns.
    
    Review the record sample to verify that any defined table record filters are correctly filtering the data.
3. Use the toggle, located in the top right corner of the window, to hide/display null fields.