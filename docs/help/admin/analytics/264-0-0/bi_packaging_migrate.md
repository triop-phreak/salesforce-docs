---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8d0aebea5d659f341211a6e94f3cd092dd562a3d747dec37c1b5b70a748fadb
title: Migrate CRM Analytics Assets with Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_packaging_migrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_migrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda631f3b84a4deb7c097acdaff2b774b343daa7fcf1904e366e7a2629c6a175
description: Use change sets to move customized CRM Analytics assets between orgs that have a deployment connection. For example, create a CRM Analytics app containing dashboards, lenses, datasets, dataflows in your Sandbox org, then migrate the app assets to your production org once testing is complete.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Migrate CRM Analytics Assets with Change Sets

Use change sets to move customized CRM Analytics assets between orgs that have a deployment connection. For example, create a CRM Analytics app containing dashboards, lenses, datasets, dataflows in your Sandbox org, then migrate the app assets to your production org once testing is complete.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip Remember, this topic describes how to migrate CRM Analytics assets—such as lenses, customized dashboards, dataset containers, and so on. It does not discuss migrating Salesforce or CRM Analytics data from org to org. Where this topic refers to a CRM Analytics dataset, what actually gets migrated is the container; the dataset metadata.

To migrate CRM Analytics assets:

1. Create and test your CRM Analytics assets in your source org, such as Sandbox. Note that assets in the Private App aren’t available for change sets.
2. From Setup in your source org, select [Outbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_outbound.htm&type=5&language=en_US) and create a new one.
3. Click **Add** in the Change Set Components section, then use the **Component Type** drop-down list to select and add your CRM Analytics assets to the change set. Each asset type is prefixed with “Analytics.” Note that you must add dependent dataflows manually. That is, if you add a dataset to a change set, the associated dataflows are not automatically picked up.
    
    ![Drop down list showing CRM Analytics components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_change_set_components.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Analytics components include Analytics applications, dashboards, dataflows, datasets, lenses, recipes, and user XMD. As you package Analytics components, keep these tips and best practices in mind.
    
    - Analytics unmanaged packages, as opposed to managed packages, are considered a developer-only feature and aren’t supported for general-purpose distribution. While Analytics unmanaged packages work as expected within the constraints of Salesforce unmanaged packages, they aren’t subject to as much testing as managed packages. Unmanaged packages come without many of the safeguards of managed packages, and are intended for developers familiar with their limitations. Also refer to the relevant topic in the [Developing and Distributing Unmanaged Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-developing-unmanaged.html).
    - Before a recipe is available for packaging, you must create a dataset with the recipe. The related dataflow must be added to the package along with the recipe for deployment to succeed.
    - Analytics Admin permissions are required to create a package but not for deployment, which requires only Salesforce admin permissions.
    - There’s no spidering between datasets and dataflows, meaning there’s no dependency following. When packaging both, they must be added manually. If they aren’t, an error appears during deployment. The same is true for change sets—when packaging both datasets and dataflows, add them manually.
    - When you package a data flow, source and security predicates aren’t included in the package.
    - Because views are user-specific, they aren’t included when you package the dashboard.
    - If you migrate dashboards manually using JSON copy-and-paste, any conditional formatting, widget-specific number formats, and measure labels on blended queries are lost. To retain these formats and labels in the migrated dashboard, include the Analytics Dataset Metadata component type when packaging your change set.
    - All custom fields used in a deployed dataflow must exist on the target org. The Analytics Cloud Integration User user must have access to the custom fields.
    - Unlike Apex or other code, the underlying JSON definition of Analytics assets are visible in a managed package.
    - The Winter ’18 release contains a beta version of Apex steps, which lets developers include custom Apex functionality in a dashboard to access Salesforce platform features that aren’t inherently supported in Analytics. If you include dashboards in a package, Apex steps aren’t included—migrate Apex classes separately.
    - Before the Spring ’17 release, images didn’t render when deploying a dashboard that used an image widget that referenced image files not available on the target org. There were two workarounds: Manually upload the images, or add a folder containing the images to the package. As of the Spring ’17 release, images are packaged with the dashboard, and references between dashboards are maintained. You can’t delete a dashboard that is referenced in a link. Either re-create the image, or link the widgets in the dashboard in the source org. Then repackage or fix the link issues in the target org.
    - Take care when packaging dataflows. Invalid schema overrides and unsupported or illegal parameters are removed. For example, `Type = dim` is no longer supported. Use `Type = text` instead. Comments in JSON are removed. Nodes can appear in a different order.
4. Click **View/Add Dependencies** to ensure all dependent assets and appropriate [permission sets and profile settings](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/distribution-perm-sets-profile-settings.html) are added.
5. Click **Upload** and select your target org, such as Production. Make sure that the target org allows inbound connections. The inbound and outbound orgs must have a deployment connection.
6. From **Setup** in your target org, select [**Inbound Change Set**s](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&type=5&language=en_US) and find the one you uploaded from your source org.
7. Validate and deploy the change set, making sure to assign the right users to any permission sets and profiles you included. Your CRM Analytics assets will be available in the target org.

#### See Also

- [Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets.htm&type=5&language=en_US)
- [Change Sets Best Practices](https://help.salesforce.com/s/articleView?id=platform.changesets_best_practices.htm&type=5&language=en_US)
- [Deploy Outbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_outbound.htm&type=5&language=en_US)
- [Deploy Inbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&type=5&language=en_US)