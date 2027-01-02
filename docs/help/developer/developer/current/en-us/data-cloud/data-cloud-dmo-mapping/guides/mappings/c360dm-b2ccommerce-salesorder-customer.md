---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f9b8e323208f552fe22771284ce8fa2d6534c37e598ef364d0169bad52e4e48
title: "B2C Commerce: Sales Order Customer Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-salesorder-customer.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-salesorder-customer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36f382446a63ffec849ca126378e7c767a185b5c3054161214526c3591949a11
products:
  - Data 360
---
# B2C Commerce: Sales Order Customer Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Sales Order Customer object represents a customer making an order.

## DLO to DMO Mapping

These data mappings relate to the Sales Order Customer object used with the B2C Commerce connector. You can add or customize the data mappings. Ensure that these data model objects (DMO) fields are mapped as custom fields to the Individual DMO.

**note:** These fields are case-sensitive.

The unique_id data field (use visitorId for the B2C Commerce connector) is mapped from the Sales Order Customer DLO to the Individual ID field on the Individual DMO via the Order Bundle. This mapping is required for activation.

| DLO Field                         | DLO Field Data Type | DMO                 | DMO Field Name           |
| --------------------------------- | ------------------- | ------------------- | ------------------------ |
| customerId                        | text                | Individual          | CustomerId               |
| customerListId                    | text                | Individual          | CustomerListId           |
| customerNo                        | text                | Individual          | CustomerNo               |
| usid                              | number              | Individual          | UsId                     |
| buyerEmail                        | text                | ContactPointEmail   | Email Address            |
| customerProfileBirthday           | text                | Individual          | Birth Date               |
| customerProfileCreationDate       | date                | Individual          | Created Date             |
|                                   | date                | ContactPointPhone   | Created Date             |
| customerProfileFirstName          | text                | Individual          | First Name               |
| customerProfileLastName           | text                | Individual          | Last Name                |
| customerProfilePhoneHome          | text                | ContactPointPhone   | Telephone Number         |
| invoiceToAddressAddress1          | text                | ContactPointAddress | Address Line 1           |
| invoiceToAddressAddress2          | text                | ContactPointAddress | Address Line 2           |
| invoiceToAddressCity              | text                | ContactPointAddress | City                     |
| invoiceToAddressCountryCode       | text                | ContactPointAddress | Country                  |
| invoiceToAddressPostalCode        | text                | ContactPointAddress | Postal Code              |
| invoiceToAddressPostBox           | text                | ContactPointAddress | Address Line 3           |
| invoiceToAddressStateCode         | text                | ContactPointAddress | State Province           |
| customerDefaultAddressAddress1    | text                | ContactPointAddress | Address Line 1           |
| customerDefaultAddressCity        | text                | ContactPointAddress | City                     |
| customerDefaultAddressCountryCode | text                | ContactPointAddress | Country                  |
| orderPlacedTimestamp              | date                | Individual          | Last Modified Date       |
| orderPlacedTimestamp              | date                | ContactPointEmail   | Last Modified Date       |
| lastModified                      | date                | ContactPointAddress | Last Modified Date       |
| unique_id                         | text                | Individual          | Individual Id            |
|                                   | text                | ContactPointEmail   | Contact Point Email Id   |
|                                   | text                | ContactPointEmail   | Party                    |
|                                   | text                | ContactPointPhone   | Contact Point Phone Id   |
|                                   | text                | ContactPointPhone   | Party                    |
|                                   | text                | ContactPointAddress | Contact Point Address Id |
|                                   | text                | ContactPointAddress | Party                    |
