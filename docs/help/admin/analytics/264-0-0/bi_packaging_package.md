---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea81f3899a37153e3e3f464ec59a0af023114b566f3c62b5fa0de1d6640195e
title: Package CRM Analytics Assets in Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_packaging_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 906317f16b9128ae1003fcb5de2bdd3d39381b7fb4303a7c5e659daa84c5aa19
description: You can create managed packages of CRM Analytics assets, including CRM Analytics apps, dashboards, lenses, datasets, recipes, dataflows, and user XMD. Use packages to distribute those assets to other users within or outside your company.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Package CRM Analytics Assets in Managed Packages

You can create managed packages of CRM Analytics assets, including CRM Analytics apps, dashboards, lenses, datasets, recipes, dataflows, and user XMD. Use packages to distribute those assets to other users within or outside your company.

A package is a container for something as small as an individual component or as large as a set of related apps. Packages can be distributed to other Salesforce users and organizations, including outside your company. While packages come in two forms—unmanaged and managed—CRM Analytics supports only managed packages, which must be created from a Developer Edition organization.

Why only managed packages? There are some key advantages, especially around licensing and managing licenses. Using AppExchange and the License Management Application (LMA), partners, ISVs, and developers can sell and manage user-based licenses for the app. Managed packages are also upgradeable, meaning you don’t have to start over; you can incrementally upgrade.

To package CRM Analytics assets:

1. From Setup in your Developer Edition org, select **Packages** and click **New** to [create a managed package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/uploading-packages.html).
2. Click **Add** in the Components tab, then from the Component Type dropdown list, select and add your CRM Analytics assets to the package. Each component type is prefixed Analytics. Add dependent dataflows manually. That is, if you add a dataset to a package, the associated dataflows aren’t automatically picked up.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Analytics components include Analytics applications, dashboards, dataflows, datasets, lenses, recipes, and user XMD.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note All custom fields used in a deployed dataflow must exist on the target org. The Analytics Cloud Integration User user must have access to the custom fields.
3. To ensure all dependent assets and appropriate [permission sets and profile settings](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/distribution-perm-sets-profile-settings.html) are added, click **View Dependencies**.
4. After your apps are packaged, [prepare them for distribution](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/uploading-packages.html).

#### See Also

- [_Salesforce DX Developer Guide_: Managing Licenses for Managed Packages](https://developer.salesforce.com/docs/platform/salesforce-dx/guide/sfdx-intro.html)