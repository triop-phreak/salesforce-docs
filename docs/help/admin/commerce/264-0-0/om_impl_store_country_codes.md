---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a57599abe7e5dfdf404c9c8e133fdc2f59da511b61e9867de8b5cbaf3ad01d33
title: State and Country Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_store_country_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_store_country_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c869d128993fd33ba390a05a75d1b0193e851e3d712e0aed08a8dbf582132ac
description: The values that you use in your store order data must match in Order Management. The values that you can use depend on whether you enable state and country/territory picklists in Salesforce.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# State and Country Codes

The values that you use in your store order data must match in Order Management. The values that you can use depend on whether you enable state and country/territory picklists in Salesforce.

If Salesforce state and country/territory picklists aren’t enabled, Order Management copies each code to the State or Country field on records in Salesforce.

- The state code value in your storefront order data must match a standard 2-character ISO state or province code.
- The country code value in your storefront order data must match a standard 2-character ISO country code.

If Salesforce state and country/territory picklists are enabled, Order Management copies each code to the State Code or Country Code field on records in Salesforce. The corresponding State or Country field is set to the matching integration value from the picklist.

- The state code value in your storefront order data must match the state code of an entry in the Salesforce state picklist.
- The country code value in your storefront order data must match the country or territory code of an entry in the Salesforce country/territory picklist.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")