---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c43171cbad0f3fd6495c661e9d2cf828b379303a5b174a05560d16fbddf92368
title: API Class dw.util.Bytes Extended to Improve Interaction with ECMAScript 6
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_typed_arrays_b2c_21_4_w8920087_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_typed_arrays_b2c_21_4_w8920087_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5594a54e7df772ad99c1504d3f3bf0562112a6b05373cff2f1d222f38f22b906
description: The dw.util.Bytes class is now more compatible with the JavaScript typed array features introduced with compatibility mode 21.2.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# API Class dw.util.Bytes Extended to Improve Interaction with ECMAScript 6

The `dw.util.Bytes` class is now more compatible with the JavaScript typed array features introduced with compatibility mode 21.2.

How: The Bytes object is now a view to a native JavaScript ArrayBuffer object like other typed arrays in JavaScript. You can create a Bytes object from a typed array. You can access the data in the array using the new method `asUint8Array()`. Also, the 10 KB limit for Bytes objects was eliminated. ArrayBuffer (`api.jsArrayBufferSize`) and string sizes (`api.jsStringLength`) quotas now enforce size limitations.

#### See Also

- [Compatibility Mode Changes](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/site_development/b2c_compatibility_mode_considerations.html)
- [Class Bytes](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/DWAPI/scriptapi/html/api/class_dw_util_Bytes.html)