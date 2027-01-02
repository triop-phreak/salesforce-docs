---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a90f2faaa9e2bd9b924bce9aeddf9f22d08ef95868937f19f480ce13fb425adb
title: Missing Feature Error
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/troubleshooting-missing-feature-error.md
canonical_url: https://docs.mulesoft.com/api-community-manager/troubleshooting-missing-feature-error
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3d990ef133717354c4e2564edd57e4013c2a02ffa72075f4f7d825cb907fc536
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Missing Feature Error

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you receive a `Missing feature` error when you install Anypoint API Community Manager, ensure
that digital experiences (previously known as _communities_) are enabled in your API Community
Manager Salesforce organization.

The error looks similar to the following issues:

1\. Lightning Community Themes(communityThemeDefinitions/acm\_template.communityThemeDefinition)
Missing feature Installing this package requires the following feature and its associated
permissions: Lightning Community Themes 2. Lightning Community
Templates(communityTemplateDefinitions/NTO.communityTemplateDefinition) Missing feature Installing
this package requires the following feature and its associated permissions: Lightning Community
Templates 3. Navigation Link Sets(navigationMenus/acm\_template\_Nav0.navigationMenu) Missing
feature Installing this package requires the following feature and its associated permissions:
Navigation Link Sets

To fix this error, follow the installation prerequisite steps in
[Enable Digital Experience](https://help.salesforce.com/s/articleView?id=sf.networks_enable.htm&type=5).

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
