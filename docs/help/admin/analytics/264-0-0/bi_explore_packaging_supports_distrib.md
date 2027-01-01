---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc968e3dcdc2ab5b84029049f222643778586e7c037e23bc6a51d074ccd285b0
title: CRM Analytics Distribution and Packaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explore_packaging_supports_distrib.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explore_packaging_supports_distrib.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e706bf4eea15b081ac3e2b2ec9ec43406e0afc7739fa89aa48f7f70bb0ca5dc8
description: Package and distribute your CRM Analytics assets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics Distribution and Packaging

Package and distribute your CRM Analytics assets.

## CRM Analytics Supports Asset Distribution and Packaging

Developers, partners, and ISVs can deploy, license, and manage CRM Analytics apps as managed apps on AppExchange, just like standard Salesforce components. Upgrade, delete, and deprecate operations are supported. Customers can browse these apps and install them.

Manage your AppExchange offerings via the License Management Application where you can specify the licensing options and create lead and license records for each install of your package. Partners can control the usage of their CRM Analytics apps by the number of users. Administrators can assign these licenses to the users, subject to the terms of the license.

To publish CRM Analytics apps on appexchange, partners can contact their Salesforce Partner Account Manager (PAM) or Technical Evangelist (TE).

- **[CRM Analytics Packaging Considerations](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using packages to distribute CRM Analytics to other Salesforce users and organizations.
- **[Migrate CRM Analytics Assets with Change Sets](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_migrate.htm&release=264.0.0&type=5)**  
    Use change sets to move customized CRM Analytics assets between orgs that have a deployment connection. For example, create a CRM Analytics app containing dashboards, lenses, datasets, dataflows in your Sandbox org, then migrate the app assets to your production org once testing is complete.
- **[Tips for Migrating CRM Analytics Assets with an Ant Script](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_migrate_ant.htm&release=264.0.0&type=5)**  
    If you use the Salesforce Ant Migration Tool to migrate CRM Analytics assets between orgs, consider the following tips.
- **[Package CRM Analytics Assets in Managed Packages](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_package.htm&release=264.0.0&type=5)**  
    You can create managed packages of CRM Analytics assets, including CRM Analytics apps, dashboards, lenses, datasets, recipes, dataflows, and user XMD. Use packages to distribute those assets to other users within or outside your company.
- **[Distribute CRM Analytics Assets Through AppExchange](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_distribute.htm&release=264.0.0&type=5)**  
    Once your managed package is certified through our security review, you can make it available to your customers by uploading it to AppExchange. You can specify your package release type, control major and minor version numbers, and specify licensing options through the Licensing Management Application.
- **[Share a CRM Analytics App After Package Installation](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_share_after_install.htm&release=264.0.0&type=5)**  
    When you install a managed or unlocked package that contains a CRM Analytics app, package installation doesn’t apply the sharing that the publisher defined for the app. After you install the package, share the app with the users and groups that need access.
- **[Use the Metadata API for CRM Analytics Assets and User XMD](https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_wave_metadata.htm&release=264.0.0&type=5)**  
    CRM Analytics provides full support for the Metadata API, which can be used to retrieve, deploy, create, update, or delete customizations for your organization.