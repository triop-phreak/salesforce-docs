---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dd30a7ecd5955234e21b78b6050d1250ec97f733ec142226daeaa2e26b06b15
title: Show Contentful Content on Storefront Next Pages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-contentful-app.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-contentful-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3b7cff320e376d25356aacb798c58073f3d979c7c18900deb28d8394cfa5382
products:
  - B2C Commerce
---
# Show Contentful Content on Storefront Next Pages

Show Contentful content on your Storefront Next pages in B2C Commerce. First, install the Contentful Integration Commerce app and connect it to your Contentful environment. Then, author preview content in Contentful before you publish it. Finally, customize Storefront Next with Contentful content, images, and videos that you add and preview in Page Designer.

To install and configure the Contentful Integration Commerce app, see [Integrate Contentful Content with Storefront Next](https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_commerce_app.htm&type=5) in _Salesforce Help_. The Commerce app installation creates a pull request in your repository with additional code. The additional code provides example pages for the Homepage and About Us page, and scripts that developers use to create the matching content model in Contentful. Map Contentful content to Storefront Next React components. The [Contentful Commerce App](https://github.com/SalesforceCommerceCloud/commerce-app-contentful) open source repository in GitHub provides detailed guidance and setup instructions.

After installing and configuring the Contentful Integration Commerce app and mapping the content model in Contentful, merchants can add Contentful components in Page Designer.

![Live preview of the storefront content in Contentful](https://developer.salesforce.com/docs/media/sfnext/sfnext-contentful-page-designer.png)

## See Also

- [Contentful Help Center](https://www.contentful.com/help/)
