---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 090bf966c4250d245e829726b49be7c5619174223f67a4b470bcb273aa4b3b9c
title: "B2C Commerce: Customer Profile Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-customerprofile.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-customerprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b153fa2b672f7dcc78e1475a1fc47b7048365d0a2f0e593f5152144039b3875e
products:
  - Data 360
---
# B2C Commerce: Customer Profile Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Customer Profile object represents a customer profile for a registered customer.

## DLO to DMO Mapping

These data mappings relate to the Customer Profile object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field     | DLO Field Data Type | DMO                   | DMO Field Name         |
| ------------- | ------------------- | --------------------- | ---------------------- |
| birthday      | date                | Individual            | Birth Date             |
| creationDate  | date                | Account               | Created Date           |
|               | date                | Contact Point Address | Created Date           |
|               | date                | Contact Point Email   | Created Date           |
|               | date                | Contact Point Phone   | Created Date           |
|               | date                | Individual            | Created Date           |
| customerNo    | text                | Account               | Customer Id            |
|               | text                | Contact Point Address | Customer Id            |
|               | text                | Contact Point Email   | Customer Id            |
|               | text                | Contact Point Phone   | Customer Id            |
|               | text                | Individual            | Customer Id            |
|               | text                | Individual            | ExternalRecordId       |
| email         | text                | Contact Point Email   | Email Address          |
| firstName     | text                | Individual            | First Name             |
| lastModified  | date                | Individual            | Last Modified Date     |
|               | date                | Contact Point Email   | Last Modified Date     |
|               | date                | Contact Point Phone   | Last Modified Date     |
| lastName      | text                | Individual            | Last Name              |
| lastVisitTime | date                | Account               | Last Activity Date     |
| homePhone     | text                | Contact Point Phone   | Telephone Number       |
| UUID          | text                | Individual            | Individual Id          |
|               | text                | Individual            | Party                  |
|               | text                | Contact Point Email   | Contact Point Email Id |
|               | text                | Contact Point Email   | Party                  |
|               | text                | Contact Point Phone   | Contact Point Phone Id |
|               | text                | Contact Point Phone   | Party                  |
