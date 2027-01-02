---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b523237a9a2d19fd674470f97fcab19d256d4a0a4f6f4c2f680c851b32cfba8
title: Access Control in Group and Professional Editions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-packages-ge-pe-access-control.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-ge-pe-access-control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ba5672522e0b6e2875e6753aa15f2fad1af308272061f2f44624a88a0195110
products:
  - AppExchange
---

# Access Control in Group and Professional Editions

Group Edition doesn’t support field-level security or custom profiles. You can manage field-level security by using the page layout for each object instead. When customers install your app, they can’t define which profiles have access to what. Ensure that your design works for the Standard User Profile. Permission sets can be installed but not updated in Group and Professional Edition orgs.

Because the page layout handles field level security, add any fields you want to be visible to the page layout. For fields to be accessible via the API or Visualforce, add them to the page layout.

