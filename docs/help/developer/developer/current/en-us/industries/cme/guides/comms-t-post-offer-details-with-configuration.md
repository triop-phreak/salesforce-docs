---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 623c2de7866f8ee5b0bf0e5028783375e858d1c2160aa873989b60d4fd206ce2
title: Post Offer Details with Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-post-offer-details-with-configuration.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-post-offer-details-with-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aebe8504d991ecf8dbd6cc954a05fb219549139cf964ccc470e49b5ef7952510
products:
  - Industry Solutions
---
# Post Offer Details with Configuration

This API (also known as Validate API) requires the same input as Get Offer details - that is, **catalogcode** and **offercode**, plus a request body. First run Get Offer Details, copy the full response, paste it as a body for the Post Offer Details with Configuration, remove contextKey from the body, and click **Send**.

Change Attribute values by modifying the **userValues** keys. For example, **"userValues": "500"**. This API will retrieve ABP prices (if configured) without the need to put item into the basket.

![Post Offer Details with Configuration](https://developer.salesforce.com/docs/media/postman_getofferdetailswithconfig.png)
