---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cef096098087267a3e8c80b1421d622bd996ad1ee4e6e5fb0e01db59621f5e9
title: Customer Profile Address Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_customer_profile_address_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_customer_profile_address_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0933198a69d03e307213d1a5b698e8e7b810d0fe64512ca1d7ee8f91d8655c4a
description: Map the B2C Commerce Customer Profile Address data lake object to the Contact Point Address data model object after you deploy the data stream.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Customer Profile Address Mapping

Map the B2C Commerce Customer Profile Address data lake object to the Contact Point Address data model object after you deploy the data stream.

The Customer Profile Address object represents an address in the address book of a registered customer. After you deploy the data stream, map the Customer Profile Address data lake object to data model objects in Data 360. You can add or customize these mappings.

   
| DLO Field | DLO Field Data Type | DMO | DMO Field Name |
| --- | --- | --- | --- |
| address1 | Text | Contact Point Address | Address Line 1 |
| address2 | Text | Contact Point Address | Address Line 2 |
| addressID | Text | Contact Point Address | Contact Point Address Id |
| city | Text | Contact Point Address | City Name |
| countryCode | Text | Contact Point Address | Country |
| creationDate | Date | Contact Point Address | Created Date |
| lastModified | Date | Contact Point Address | Last Modified Date |
| postalCode | Text | Contact Point Address | Postal Code |
| stateCode | Text | Contact Point Address | State Province Name |
| UUID | Text | Contact Point Address | PartyId |