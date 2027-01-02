---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e18a14e9d410c44f2d7074fa1c7b92518fe4361fd9f98a4e8c22ab03d34e6fff
title: Case
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkdw-sforce-api-objects-case.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkdw-sforce-api-objects-case.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45882d056c6101b5b32d06c0316fe7bd8a235d1947217eae16b1a80790828774
products:
  - Work.com
---

# Case

Employee Concierge uses the standard object Case to store and manage employee support ticket data. The Employee Concierge managed package also installs a custom field for the Case object.

## Custom Fields

| Field                       | Type     | Properties                                    | Description                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------- | -------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| wkdw\_\_TicketCategory\_\_c | picklist | Create, Filter, Group, Nillable, Sort, Update | Specifies the API name of the type of support ticket created by an employee or IT Agent. Available on the new ticket form if more than one category exists. By default, Employee Concierge includes one ticket category, `IT`. Available in API version 51.0 and later. The API name value in this field must match the value in the wkdw_Name\_\_c field on the related wkdw_TicketCategoryDefinition\_\_mdt record. |

## Usage

To create more ticket categories, use the custom metadata type wkdw\_\_TicketCategoryDefinition\_\_mdt. If you add ticket categories, use the Ticket Category field (wkdw\_\_TicketCategory\_\_c) to give users the ability to choose from a list of available categories when creating a ticket. Ticket categories can be based on any business need or classification, such as electrical, mechanical, or HR.

**See Also**

- [wkdw\_\_TicketCategoryDefinition\_\_mdt](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkdw-sforce-api-objects-ticketcategorydefinition__mdt.md)
