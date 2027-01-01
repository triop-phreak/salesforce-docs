---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fb64179f2b22ad84a8bd322d6b02827a27a530e3e84859e303b389b9f37b595
title: ccdl_customer_profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_customer_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_customer_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f47f4b8a88b58d94cea8247e4cfd423454baa81b606b68faf2a687cf30a34a4
description: Contains B2C Commerce customer profile information including contact details, preferences, and activity timestamps.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_customer\_profile

Contains B2C Commerce customer profile information including contact details, preferences, and activity timestamps.

Default refresh frequency: **Daily**.

Primary Key: (universally unique identifier (UUID)).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| birthday | Date | Customer's birth date |
| companyName | String | Company name for B2B customers |
| creationDate | DateTime | Timestamp when the customer profile was created |
| customerListId | String | Customer list identifier |
| customerNo | String | Customer number identifier |
| email | Email | Customer's email address |
| fax | String | Customer's fax number |
| firstName | String | Customer's first name |
| gender | Enum-Of-Int | Customer's gender |
| jobTitle | String | Customer's job title |
| lastLoginTime | DateTime | Timestamp of customer's last login |
| lastModified | DateTime | Timestamp when the profile was last modified |
| lastName | String | Customer's last name |
| lastVisitTime | DateTime | Timestamp of customer's last site visit |
| nextBirthday | Date | Customer's next upcoming birthday |
| phoneBusiness | String | Customer's business phone number |
| phoneHome | String | Customer's home phone number |
| phoneMobile | String | Customer's mobile phone number |
| preferredLocale | String | Customer's preferred locale setting |
| salutation | String | Customer's salutation (for example, Mr., Mrs.) |
| secondName | String | Customer's middle or second name |
| suffix | String | Customer's name suffix |
| taxID | String | Customer's tax identification number |
| taxIDType | Enum-Of-String | Type of tax identifier |
| title | String | Customer's title |
| UUID | String | Unique customer identifier |