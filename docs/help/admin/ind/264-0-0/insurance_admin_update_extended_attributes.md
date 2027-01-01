---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ddb514006f0b7211aacbc5ac75dd92d7b07da8e638364d66c7428ca629edfac
title: Update Existing Extended Attribute Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_update_extended_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_extended_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cea9f86c0e4fbb4a78818e21791b2db6d815e0c4695e5d1d396781a99c898a5
description: Prior to the Summer '25 release, AttributeNameOverride was used to look for an object in the record picker. If you have extended attribute definitions created prior to that release, check them to be sure the Code field of the attribute definition is set to the object's API name.
products:
  - Insurance
release: "264"
---
# Update Existing Extended Attribute Definitions

Prior to the Summer '25 release, AttributeNameOverride was used to look for an object in the record picker. If you have extended attribute definitions created prior to that release, check them to be sure the Code field of the attribute definition is set to the object's API name.

1. Find the existing attribute definition for all the existing extended attributes, such as Asset Record Name or Contact Record Name.
2. Update the **Code** field (1) to the referred object’s API name, for example Asset.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

![Example of changing the Code field on an attribute definition to match the object's API name, in this case Asset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/update_extended_attribute_code.png)

Be sure to test your change using the configurator.