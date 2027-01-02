---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50bdc40d012b5219b76d1ad5d893c7cf522ca87700c06814e1b43e4f303829d2
title: Limited Access License for Package Developers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-pkg-slalf-pkg-dev.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-pkg-slalf-pkg-dev.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 591de2bb54b9395b038d36238805b4436dca5493fbd6213ba2b6d5f1ec97d36f
products:
  - AppExchange
---

# Limited Access License for Package Developers

The Salesforce Limited Access - Free is designed for users whose role is to build customizations or applications. This license provides access to the Dev Hub, development tools, and environments. In the production org, this license restricts access to standard and custom objects. Partner Business Orgs (PBO) include 100 Salesforce Limited Access - Free user licenses.

If the Salesforce Limited Access - Free license isn’t already enabled in your PBO, log a case with [Salesforce Partner Support](https://partners.salesforce.com) to request up to 100 licenses. A Salesforce admin can upgrade a Salesforce Limited Access - Free license to a standard Salesforce license at any time.

Certain developer features aren’t available with the Salesforce Limited Access - Free license.

- To provide the ability to create and manage org shapes, assign the Salesforce user license. The Salesforce Limited Access - Free license isn’t supported at this time.
- Users with the Salesforce Limited Access - Free license and View All Records permissions can create scratch orgs using an existing org shape.
- Users with the Salesforce Limited Access - Free license and View All Records permissions can view scratch org snapshots created by users other than themselves.
- The Salesforce Limited Access - Free license doesn’t provide access to some Salesforce CLI commands, such as `sf limits api display`.
- Contact your Salesforce admin for API limits information.

If your developers need broader access, consider assigning the Salesforce license. For details, see [Standard User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&type=5) in _Salesforce Help_.
