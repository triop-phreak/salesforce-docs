---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6175d051b3006c75d638fa9050125ad16781bba6c142864d14a91e55b454c87f
title: Constrain Product Attributes Using a Format Mask
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_constrain_product_attributes_using_a_format_mask.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_constrain_product_attributes_using_a_format_mask.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9581defa297c8843939b7c877d5e1f57c163f822d9f14a4806d5a6903da16029
description: You can constrain attribute values using a format mask. By applying a format mask, you ensure that a user can type only in a predetermined pattern. The format mask is a part of setting up product attributes on a product.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Constrain Product Attributes Using a Format Mask

You can constrain attribute values using a format mask. By applying a format mask, you ensure that a user can type only in a predetermined pattern. The format mask is a part of setting up product attributes on a product.

For example, if a field contains a telephone number, you can define an attribute mask that constrains the value to an appropriate set of data, such as `(999) 999-9999`.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

Industries CPQ in LWC doesn't currently support using format masks to constrain attribute values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not use a format mask to restrict the length or numeric value of an attribute. Use the **Min** and **Max** or **Min Length** and **Max Length** boxes instead. See [Create a New Product Attribute](https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_new_product_attribute.htm&language=en_US).

An attribute format mask can use the following characters:

- The letter `A` represents any letter.
- The number `9` represents any number.
- An asterisk (`*`) represents any letter or number.
- A question mark (`?`) means, that part of the mask is optional.

You can also use any character or a space as a default placeholder character. If you omit a placeholder character, the underscore (`_`) is used.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note When using a Format Mask, any prefix you create isn’t saved as part of the value in the AttributeSelectedValues\_\_c field. Only the values you enter are stored.