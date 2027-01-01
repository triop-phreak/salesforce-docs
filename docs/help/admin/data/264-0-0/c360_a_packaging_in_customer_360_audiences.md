---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e8d22d0ba251f50428756b64016739ffd26612a34d4105963fd4a52e9ca1459
title: Packaging in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_packaging_in_customer_360_audiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_packaging_in_customer_360_audiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc743f607f599247377547f37fa57dda87d4f223818c01f21bc49e89299f8dbc
description: A package can contain small individual components or a large set of related apps. You create a data kit with the packageable features and add the data kit to a package. You can distribute this package to other Salesforce users and orgs, including people outside your company.
products:
  - Data 360
release: "264"
---
# Packaging in Data 360

A package can contain small individual components or a large set of related apps. You create a data kit with the packageable features and add the data kit to a package. You can distribute this package to other Salesforce users and orgs, including people outside your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in all editions except <strong>Starter</strong></td></tr></tbody></table>

## Packageable Components

To know more about the support available for Data 360 packageable components, see [Data Cloud Extensibility Readiness Matrix](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_isv_readiness_data.htm).

## Managed Package

Use a managed package if you plan to list an app on AppExchange. Managed packages use namespaces that make the content unique to the developer. They also support versioning and push upgrades that allow you to upgrade the packages that are installed in subscriber orgs.

Some Salesforce customers use packaging as part of their application lifecycle management.

## Unmanaged Package

You can create an unmanaged package in any Salesforce edition (Enterprise, Unlimited, Performance, and Developer). Unmanaged packages aren’t upgradable, but all the contents in the package are editable after installation. To replace the installed contents with a newer version, uninstall then reinstall the newer unmanaged package.

## Dedicated Data 360 Package

When creating a managed package with Data 360 metadata, you must isolate the Data 360 metadata from the other Salesforce metadata by creating separate packages that contain only Data 360 metadata. Then create package dependencies between your dedicated Data 360 package and any related packages.

## Unlocked Packages

An unlocked package is a container for your Salesforce metadata. It provides a trackable way to add, edit, remove, and deploy customizations across orgs, making it easier to manage and upgrade internal business applications. Unlocked packages aren't supported for Data 360 objects.

## Second-Generation Managed Packaging in Data 360

Salesforce has first-generation managed packaging (1GP) and second-generation managed packaging (2GP). Going forward, we recommend that all new packages be created using the second-generation managed package. You can use managed 2GP packaging to organize your source, build small modular packages, integrate with your version control system, and better use your custom Apex code. With version control being the source of truth, there are no packaging or patch orgs.

## Locking and Unlocking Metadata in a Managed Package

All Data 360 feature metadata in a managed package is locked. As a package owner, you can control and protect the data kit metadata from unauthorized changes. After you install a package and deploy the data kit components, the components are locked. Susbcribers can add entities but can't modify or delete any deployed mappings or entities. If modifications are made to the deployed metadata entities, they're overwritten when the data kit is redeployed.

## Versioning

Package versions let you evolve the components in managed packages gracefully by releasing subsequent package versions without breaking existing users using the package.

## Push Upgrade

Automatically upgrade your subscriber to a newer version of the package. You can use this feature to ensure that all your orgs are on the same or latest version of your package.

## AppExchange

Packages must be in a Managed-Released state to be listed on AppExchange for distribution.

## Additional Resources

To learn more about this topic, review the associated Trailhead content.

![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png)[Packaging and Data Kits in Data Cloud](https://trailhead.salesforce.com/content/learn/modules/packaging-and-data-kits-in-salesforce-cdp)

![Graphic divider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Comms_DC_Divider_tan.png)

- **[Create and Install Your Managed Package for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_install_package.htm&release=264.0.0&type=5)**  
    Use a managed package to build a Data 360 app and distribute it on AgentExchange. Packaging is the container that you fill with metadata, and it holds the set of related features, customizations, and schema that make up your app. A package can include many different metadata components, and you can package a single component, an app, or library.
- **[Packaging Data 360 Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_packaging_data_cloud_enrichments.htm&release=264.0.0&type=5)**  
    Use second-generation managed packaging (2GP) to move Data 360 enrichments between orgs.

#### See Also

- [_Salesforce Help_: Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&release=264.0.0&type=5 "Use a data kit in Data 360 to streamline package creation and installation. You can manage all packageable Data 360 features in the data kit. You can create data stream bundles and also include data model customization and relationships.")