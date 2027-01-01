---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68c898e8072565ca2749e030f9e4e1485a559fcc6e0e0467dd8046f35f1d710b
title: ccdl_customer_profile_address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_customer_profile_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_customer_profile_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b58a86d484a5a74bc3342d3cf804d61c47afd432e957877f7c72caae2edf9c7
description: Contains B2C Commerce customer address information. Each record represents one address in a customer's address book.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_customer\_profile\_address

Contains B2C Commerce customer address information. Each record represents one address in a customer's address book.

Default refresh frequency: **Daily**.

Primary Key: (addressID, UUID).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| address1 | String | First line of the street address |
| address2 | String | Second line of the street address |
| addressID | String | Address identifier |
| city | String | City |
| companyName | String | Company name |
| countryCode | Enum-Of-String | Country code |
| creationDate | DateTime | Timestamp when the address was created |
| firstName | String | First name of the address contact |
| jobTitle | String | Job title of the address contact |
| lastModified | DateTime | Timestamp when the address was last modified |
| lastName | String | Last name of the address contact |
| phone | String | Phone number for the address |
| postalCode | String | Postal code |
| postBox | String | Post box |
| salutation | String | Salutation of the address contact (for example, Mr., Mrs.) |
| secondName | String | Middle or second name of the address contact |
| stateCode | String | State or province code |
| suffix | String | Name suffix of the address contact |
| suite | String | Suite |
| title | String | Title of the address contact |
| UUID | String | Unique customer identifier. Links to ccdl\_customer\_profile |