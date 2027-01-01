---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f0fb722b2e6660bed33c3900c62e546f9f81b040c0dfd0e530ad96a120eb0a5
title: Data Lake Object Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_dlo_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_dlo_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 057a6ffcd62bad815d44f3de4f73124d2d827ab662459f4989c7b5a2ca1f4747
description: See the field structure of the Promotion Measures and Account Plan Measures data lake objects exported to Data 360, and how Data 360 matches data types when mapping to a DMO.
products:
  - Consumer Goods
release: "264"
---
# Data Lake Object Structure

See the field structure of the Promotion Measures and Account Plan Measures data lake objects exported to Data 360, and how Data 360 matches data types when mapping to a DMO.

When you create a data stream, Data 360 attempts to detect the data type of each field.

When mapping the data lake object (DLO) to a data model object (DMO), the data type of the DLO field must match the data type of the DMO field.

The DLOs have the following structure in Data 360 after the data transfer.

## Promotion Measures DLO

**Object Name:** promotionmeasures\_<organization\_id>

The object contains these fields.

- **rowid**: the unique row identifier, typically structured as <promotionid>/<tacticid>/<measurecode>/<productid>/<year>
- **sfdcorganizationid**: source Salesforce organization ID
- **salesorg**: sales organization name
- **promotionid**: promotion Salesforce ID
- **categoryid**: category Salesforce ID
- **tacticid**: tactic Salesforce ID
- **measurecode**: measure code
- **productid**: product Salesforce ID
- **startdate**: promotion start date
- **enddate**: promotion start date
- **year**: The year. If the business year is enabled for the sales organization, the system uses the business year. Otherwise, the system uses the calendar year.
- **period1 … period70**: The measure values for each period. Custom calendars support a maximum of 70 periods. The system stores each value in the corresponding period. For example, if a promotion spans periods 4 through 8, the promotion records contain measure data for those periods. Period 1 represents the first period of the business year or standard calendar.
- **timestamp**: Last updated timestamp for the promotion writeback
- **lastmodified**: The timestamp when the record was exported
- **isdeleted**: Indicates whether the record is deleted

## Accountplan Measures DLO

**Object Name:** accountplanmeasures

The object contains these fields.

- **rowid**: the unique row identifier, typically structured as accountid>/<categoryid>/<measurecode>/<productid>/<year>
- **sfdcorganizationid**: source Salesforce organization ID
- **salesorg**: sales organization name
- **accountId**: account Salesforce ID
- **categoryid**: category Salesforce ID
- **measurecode**: measure code
- **productid**: product Salesforce ID
- **year**: The year. CBP is enabled only when the business year is activated.
- **period1 … period70**: The measure values for each period. Custom calendars support a maximum of 70 periods. The system stores each value in the corresponding period. For example, Period 1 represents the first period of the business year or standard calendar.
- **timestamp**: Last updated timestamp for the promotion writeback
- **lastmodified**: The timestamp when the record was exported
- **isdeleted**: Indicates whether the record is deleted