---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5df8e0be78892bd97d22289115af5000b61b60fe6a5bc0b4cd22360093af2f9
title: Surface Amazon RDS Data in Salesforce UI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/sf-connect-amazon-rds/guides/surface-data.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/surface-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99936cae3c579e8d583b67ee28b0a7939b9d6693034e84983561a34234d227c0
products:
  - Salesforce Platform
---
# Surface Amazon RDS Data in Salesforce UI

To provide a complete view of recent customer orders for support agents and sellers in Salesforce, make these updates.

- Create an indirect lookup relationship that links the new external object Order to the standard object Account.
  1. From Setup, in the Quick Find box, enter `External Objects`, and then select **External Objects**.
  2. Select Order external object.
  3. Next to the `customerID` field, click **Edit**, and then click **Change Field Type**.
  4. Set these fields:
     - Data Type: _Indirect Lookup Relationship_
     - Related To value: _Account_
     - Target Field: _Customer_ID\_\_c_ (the custom field you created after loading the sample data)
- Add the Related List for orders to the page layout for Account.

You can now view the order data stored in Amazon RDS in the context of the customer information stored in Salesforce.
