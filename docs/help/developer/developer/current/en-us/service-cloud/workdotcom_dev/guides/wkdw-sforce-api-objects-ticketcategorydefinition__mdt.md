---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9122874840d4d3056d8ca1734130e6b1cdd2fce9bd2231b8213578e325224972
title: wkdw__TicketCategoryDefinition__mdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkdw-sforce-api-objects-ticketcategorydefinition__mdt.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkdw-sforce-api-objects-ticketcategorydefinition__mdt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17bed265b34a35c1a3eef2dae6620c2d8558b8590bdcffb72c8d31f68d727e10
products:
  - Work.com
---

# wkdw\_\_TicketCategoryDefinition\_\_mdt

Defines the type of ticket category in Employee Concierge. This custom metadata type is available in orgs that have Employee Concierge installed in API version 51.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

<sfdocstbl><table><col /><col /><col /><col /><thead><tr><th>Field</th><th>Type</th><th>Properties</th><th>Description</th></tr></thead><tbody><tr><td>wkdw\_\_IsActive\_\_c</td><td>boolean</td><td>Defaulted on create, Filter, Group, Sort</td><td>Indicates whether this ticket category is active or not. By default, the value for this field is <code>true</code>.</td></tr><tr><td>wkdw\_\_Name\_\_c</td><td>text</td><td>Filter, Group, Sort</td><td>The unique name of the ticket category. The value for this field must match the corresponding API name value in the ticket category picklist field (wkdw\_\_TicketCategory\_\_c on the Case object).</td></tr><tr><td>wkdw\_\_QuickAction\_\_c</td><td>text</td><td>Filter, Group, Sort</td><td><p>The set of fields associated with the ticket category. These fields are available on the new ticket form when this ticket category is selected.</p> <p>Specify the full API name of the quick action, including the org namespace prefix.</p> <p>The record type of the quick action determines the record type for tickets created using the associated ticket category. One record type can have several ticket category definitions associated with it.</p></td></tr></tbody></table></sfdocstbl>

## Usage

Ticket categories give employees and IT Agents the ability to create more than one type of support ticket in Employee Workspace. Ticket categories can be based on any business need or classification, such as electrical, mechanical, or HR.

By default, only one ticket category is available, but additional categories can be created using the custom metadata type wkdw\_\_TicketCategoryDefinition\_\_mdt. For each ticket category, use the Ticket Category field (wkdw\_\_TicketCategory\_\_c) to give users the ability to choose from a category when creating a ticket. The wkdw\_\_TicketCategory\_\_c and

You can customize the fields and page layouts for each ticket category you create.

**See Also**

- [Case](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkdw-sforce-api-objects-case.md)
- [_Salesforce Help_: Create Ticket Categories](https://help.salesforce.com/articleView?id=ec_create_ticket_categories.htm)
