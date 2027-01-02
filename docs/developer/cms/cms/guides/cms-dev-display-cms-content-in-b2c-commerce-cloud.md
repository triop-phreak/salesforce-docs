---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a8e4a82710ad3b3fda01cc5ac7466547411557c410507da1eae9d3dc3fa2025
title: Display CMS Content in B2C Commerce Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-display-cms-content-in-b2c-commerce-cloud.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-b2c-commerce-cloud.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64cd08cafb60b55063e0d95be878a7ee5ce68a246113a15ec1f1378034eea929
products:
  - Salesforce CMS
---
# Display CMS Content in B2C Commerce Cloud

You can use CMS content in B2C Commerce Cloud on Page Designer pages or as assets for content slots. CMS channels provide the connection to CMS. B2C Commerce Cloud components allow Page Designer and content slots to access the content.

## Before You Begin

Before you configure B2C Commerce Cloud for access to CMS, complete steps 1 and 2 in [Display CMS Content in Other Systems](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-other-systems.md).

## Set Up Content Sharing

After you prepare your content and configure CMS, add the channel to display your CMS content in B2C Commerce Cloud.

1.  Add the CMS channel to your B2C Commerce Cloud Business Manager site library.
    1.  Open Business Manager.
    2.  Select **Administration** | **Sites** | **Libraries** | **_site_** | **General**.
    3.  At the bottom of the page, assign the CMS channel to your site library.
2.  In B2C Commerce Cloud, create a component type for each shared CMS content type.

## See Also

- [_B2C Commerce Cloud_: Create Page and Component Types](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_dev_pd_page_comp_types.html?cp=0_6_6_1)
- [B2C Commerce Cloud Component Types for CMS Content](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-b2c-commerce-cloud-component-types-for-cms-content.md)
