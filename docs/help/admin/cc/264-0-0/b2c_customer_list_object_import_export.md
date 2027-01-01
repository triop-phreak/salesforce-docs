---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20d266265597e9856253e3180d0b28163ce2f4449c32af453836d99a5bace25e
title: Customer List Object Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_customer_list_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_customer_list_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26f341d41a008bbff024ec630e96adeeae417da4c5e8525c300d065762ddf363
description: The customerlist2.xsd contains the meta information and security preferences of the list itself, and all the customers. Each file represents one customer list if you perform a site export and select all the lists. Each file takes the name of the list itself, for example, SiteGenesis.xml for the SiteGenesis customer list.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Customer List Object Import/Export in B2C Commerce

The customerlist2.xsd contains the meta information and security preferences of the list itself, and all the customers. Each file represents one customer list if you perform a site export and select all the lists. Each file takes the name of the list itself, for example, SiteGenesis.xml for the SiteGenesis customer list.

The XML format for customer lists, customerlist2.xsd, is similar to the previous customerlist.xsd with added customer.xsd data. Site assignments to a customer list are imported as a site preference, similar to catalog, inventory list, and price book assignments. B2C Commerce exports the same customers for all sites assigned to the same customer list.

B2C Commerce exports assignments between customer lists and customers as part of customergroup.xsd. See the schemas for additional details.

The customer import logic verifies that an imported customer number isn’t identical to an existing customer number. The system rejects a customer number that matches an existing customer number. This behavior makes sure that customers can’t view orders not belonging to them. Salesforce recommends importing customers before importing orders.

## Business Manager Import Location

**site** | **Merchant Tools** | **Customers** | **Import & Export** | **Customer Lists**

**site** | **Administration** | **Site Development** | **Site Import/Export** | **Customer Lists**

## Pipelets

ImportCustomerList

ExportCustomerList

_Granularity:_ customer list

## Customer Object Import/Export in B2C Commerce

Use the elements in the customer.xsd and considerations when creating values for them.

### Business Manager Import Location

**site** | **Merchant Tools** | **Customers** | **Import & Export** | **Customer**

### Pipelets

ImportCustomers

ExportCustomers

_Granularity:_ passed customers.

### Element: Customer Address

Customer import never sets an address as the customer's default address if it's explicitly marked as `preferred='false'`. To import customers with no default address, set `preferred` to `false` for all addresses.

### Element: Customer Number

When importing customers, the customer number is optional.

If the import file provides the customer number, the import creates a customer using it and identifies that customer by the number when updating the record.

If the import file doesn't provide a customer number, the system identifies the customer by their login.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Make sure customer login is unique and case-sensitive if password encryption isn’t in "scrypt" format.

If the system doesn't find the customer, it creates a customer record using a system-generated customer number.

### Data Group: Customer Lists

Site Import/Export supports the data group customer lists. B2C Commerce imports site assignments to a customer list as a site preference, similar to catalog, inventory list, and price book assignments. B2C Commerce exports the same customers for all sites assigned to the same customer list.

### Element: Gender

If the gender element isn't present in the import file, gender isn't updated in the database. If gender is empty, gender is set to null in the database. If the gender element has the value of male or female in the import file, B2C Commerce stores male as one in the database and female as two. If the gender attribute has a numeric value, B2C Commerce stores the value in the database as is.

### Element: Country-Code

The `country-code` child element of the `address` complex type allows the import or export of country codes with one or two characters. Previous to version 12.2, B2C Commerce imported or exported only two character country codes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Country codes aren’t exported if they contain only whitespace. However, even though the country codes aren’t included in the exported XML file, the address is still exported.

Customer addresses including an address ID with leading or trailing whitespace are properly exported. Previous to version 12.2, it wasn’t possible to export a customer address that included leading or trailing whitespace.