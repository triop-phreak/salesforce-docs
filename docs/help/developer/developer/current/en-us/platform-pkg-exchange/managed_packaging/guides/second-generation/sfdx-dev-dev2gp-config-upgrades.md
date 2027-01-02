---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 010a5d747eb1c8cc6b41bff56a5660d327448abbb04ee7a452d669e568876164
title: Understanding Package Upgrades with Ancestry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-config-upgrades.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-config-upgrades.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 377b448d1b07253d7e05f811568aa5fccb629e0ee9d0ef4f263da9ebb054c5e1
products:
  - AppExchange
---

# Understanding Package Upgrades with Ancestry

Review how package ancestry impacts which package version upgrades are allowed.

Refer to this table and the package ancestry tree to understand whether your subscribers can upgrade between these 2GP package versions.

**Example Package Ancestry Tree**

![Graphic of a package ancestry tree](https://developer.salesforce.com/media/pkg2_dev/pkg2_ancestry_upgrades.png)

| Upgrade From | Upgrade To | Will This Package Upgrade Succeed?                                                                                                                                                  |
| ------------ | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1          | 1.7        | Yes                                                                                                                                                                                 |
| 1.3.2        | 1.3.4      | Yes. Both 1.3.2 and 1.3.4 are patch versions within the same major and minor version. You’re allowed to upgrade between patch versions that share the same major and minor version. |
| 1.3.1        | 1.7        | Yes. 1.3.1 is a patch version. Because upgrading from 1.3 to 1.7 is allowed, you can also upgrade from 1.3.x to 1.7.                                                                |
| 1.2          | 1.3        | No. These two versions don’t share an ancestry path.                                                                                                                                |
| 1.5          | 1.7        | No. These two versions don’t share an ancestry path.                                                                                                                                |
| 1.4          | 1.3.3      | No. Downgrading an installed package isn’t allowed.                                                                                                                                 |
| 1.0          | 1.8        | Yes                                                                                                                                                                                 |
