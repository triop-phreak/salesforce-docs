---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c97a10cfbaf2032c32b4a2cd8009a4630355fcf1695c191d95e164597cd96946
title: Determine Which Users Can Access a Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pkg_subscriber_determine_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pkg_subscriber_determine_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a22bf919503da20503dc9554962b60b975857724fa79eeb9b2a2744a21e3c3f
description: If you use an Enterprise, Unlimited, Performance, or Developer Edition organization, you can choose which users have access to the package.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Determine Which Users Can Access a Package

If you use an Enterprise, Unlimited, Performance, or Developer Edition organization, you can choose which users have access to the package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When installing a package you’re prompted to select which users can access the package. Your can choose from admins only, all users, or specific profiles. Review what package access is granted to each user type.

  
| Admins Only | All Users | Specific Profiles (Full Access) |
| --- | --- | --- |
| Object permissions—Read, Create, Edit, Delete, View All Records, and Modify All Records enabled | Object permissions— Read, Create, Edit, and Delete enabled | Object permissions— Read, Create, Edit, and Delete enabled |
| Apex classes—enabled | Apex classes—enabled | Apex classes—enabled |
| Visualforce pages—enabled | Visualforce pages—enabled | Visualforce pages—enabled |
| App settings—enabled | App settings—enabled | App settings—enabled |
| Tab settings— access varies and is determined by the package developer | Tab settings— access varies and is determined by the package developer | Tab settings— access varies and is determined by the package developer |
| Page layout settings—access varies and is determined by the package developer | Page layout settings—access varies and is determined by the package developer | Page layout settings—varies based on package developer |
| Record Type settings—access varies and is determined by the package developer | Record Type settings—access varies and is determined by the package developer | Record Type settings—access varies and is determined by the package developer |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you choose to install for All Users, the Customer Portal User, Customer Portal Manager, High Volume Customer Portal, Authenticated Website, Partner User, and standard profiles receive no access.

Packages installed in Professional and Group Edition organizations are installed with “Full Access” to all user profiles. However, regardless of Edition, all custom objects are installed in “In Development” mode, which hides them from all standard users. Users must have the “Customize Application” permission to view custom objects in “In Development” mode. When you’re ready to roll out the package to other users, change the custom object status to “Deployed.”

If the package developer has included settings for custom profiles, you can incorporate the settings of the publisher’s custom profiles into your profiles without affecting your settings. Choose the name of the profile settings in the dropdown list next to the profile that you’re applying them to. The current settings in that profile remain intact.