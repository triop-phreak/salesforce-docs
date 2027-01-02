---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecc33aa1bd0732c1288ae7c24445f29f4e272e6a15afb44e35d5c5f14fa457e5
title: Extending the License Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-extend.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-extend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bff3bf1eabaf77597934ebc93357115cbd0f4df91ba8cf88015f3cf35c9b8d3
products:
  - AppExchange
---

# Extending the License Management App

The License Management App (LMA) is a managed package that you can customize and extend. In addition to using the LMA to manage leads and licenses, many partners also integrate it into their existing business processes.

The LMA includes these custom objects:

- [License](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_license_details.htm)
- [Package](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-package-details.md)
- [Package Version](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-package-details.md)

You can add custom fields to the objects as long as you don’t mark your custom fields as required.

- **[Package and Package Version Object Fields](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-package-details.md)**


    The License Management App (LMA) includes a Package custom object and a Package Version custom object. These objects display details about each 1GP or 2GP package and package version you’ve listed on AgentExchange.

- **[License Object Fields](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-license-details.md)**


    Use the License custom object to set limits on how many users in the subscriber’s org can use your app and for how long.

- **[Adding Custom Automation to License Management App Objects](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-customer-success.md)**


    Here are some examples of how you can use the License Management App (LMA) to grow your business and retain customers.
