---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08c00e7ad9aec099ed8f2357290d38278fcf43e5e1a5ae21906d436f1676fa9e
title: Filter Salesforce Object Records for Seeding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_filter_object_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_filter_object_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75ad3d5d892bf9149ae5d9e47b55d60d7ee5f9e0c7d644707fca82a98c880a0c
description: Limit the records used for seeding to control which data is copied. Filtering object records helps make seeding more efficient and relevant for its specific purpose, such as testing. Strategic filtering prevents the inclusion of unnecessary or problematic data, such as redundant child objects or unconverted leads, which maintains data integrity.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Filter Salesforce Object Records for Seeding

Limit the records used for seeding to control which data is copied. Filtering object records helps make seeding more efficient and relevant for its specific purpose, such as testing. Strategic filtering prevents the inclusion of unnecessary or problematic data, such as redundant child objects or unconverted leads, which maintains data integrity.

For purposes of seeding, you can filter an object's records by defining any combination of the following filtering criteria:

- Field(s), for example, Account Type
- Date(s), for example, Created Date

## Filter Records by Fields

You can define search criteria for each of the objects that are either roots or children of other nodes. You can add multiple filters to the criteria. There is an implicit AND between various filters in a group and an explicit OR between filter groups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note A filter group is a filtering statement, which can be either a simple filtering statement or a compound filtering statement.

Converted Leads cannot be seeded. To exclude Converted Leads from the seeding template, define the filter group (1st field) Converted (2nd field) equal to (3rd field-toggle) No, and continue with Step 5.

In the Filter records by fields section, define a filter group:

1. In the 1st field, filter or scroll to select the desired object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note In the Limit/Coverage drop-down menu, you can only select a field if you have first chosen the Sample for coverage option.
2. From the 2nd field drop-down list, select an operator. If you want to filter a lookup field for an id that is empty, you must select the is NULL operator. This option is only available if the field is nullable.
3. In the 3rd field, select/enter/paste either a single value or multiple values, as applicable to the selected operator in the 2nd field. You must comma-separate multiple values pasted/entered in this field.
4. As necessary, click Add to create additional AND conditions in the filter group, thereby creating a compound filtering statement.
5. As necessary, click Add OR to add another filter group. Click Add to create additional AND conditions in this filter group and repeat to add more objects.
6. Use the filter type to filter for a list of values on a specific field.
7. Click Save.

## Filter Person Accounts

To configure your seeding template to filter Person Account object records, do the following:

1. In the Account object node, click the three dots > Filter.
    
    The Filters dialog opens.
2. In the Filter records by fields section, define the following filter group:
    
    - (1st field) Is Person Account (2nd field) equal to (3rd field-toggle) Yes.
3. Click Save.

When seeding Account object records of type Person Accounts, it is not necessary to add the Contact object as a child of Account. Why? Because Salesforce automatically creates and/or updates the corresponding Contact, with all its relevant details, for each Person Account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Even if you do add the Contact object as a child of the Account object, the Seeding application skips seeding Contact object info.

## Filter Individual Accounts

To configure your seeding template to filter Individual Account object records, do the following:

1. In the Account object node, click the three dots > Filter.
    
    The Filters dialog opens.
2. In the Filter records by fields section, define the following filter group:
    
    - (1st field) Record Type ID (2nd field) equal to (3rd field) Individual
3. Click Save.

When an Individual Account is created in Salesforce, it is created with a new, empty contact. Therefore, when seeding Account object records of type Individual, you must add in your seeding template the Contact object as a child of Account. Why? In order that each Account object record being seeded is updated with its corresponding contact and contact details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note It is not necessary to seed the Counterrevolutionary junction object, as Salesforce automatically creates and/or updates this object.

## Filter Records by Date

You can filter your search according to a specific time classification. In the Filters dialog > Filter records by fields section, define a filter group, as follows:

1. In the 1st field of the filter group, select a date-related field. For example, Created Date.
2. From the 2nd field drop-down menu, select the time frame.
3. In the 3rd field, enter the number relevant to your search.
4. From the 4th field drop-down menu, select the time classification.
5. As necessary, click Add to create additional AND conditions in the filter group, thereby creating a compound filtering statement.
6. As necessary, click Add OR to add another filter group. Click Add to create additional AND conditions in this filter group.
7. Click Save.

## Preview Object Record Samples

You can view a sample of an object's records that would be seeded.

1. In the Template Builder tab, do one of the following:
    - For a displayed Nodes template: Select or hover over an object node containing records, whether in the Roots panel, the Parents panel, or the Children panel, and click the three dots.
    - For a displayed Levels template: In the Roots panel, select or hover over a root object containing records, and click the three dots.
2. In the displayed context menu, select Preview records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note If the seeding template is defined with a reference to an anonymization template and you do not have permission to view production data in the Source Service, the Preview Records option is not available in the node context menu of an object.
    
    A window opens containing a table that presents a sample of the object's table's records that would be seeded if you executed a seeding job using the displayed Nodes or Levels template.
    
    - The table format presents object records in rows and object fields in columns.
    - Filtered object fields appear highlighted in blue.
    
    Review the record sample to verify that any defined object record filters are correctly filtering the data.
3. Use the toggle, located in the top right corner of the window, to hide/display null fields.