---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb893d88642716e8050e926a015cdd2ef571eab2a9d28b74b0051edf18d03bd7
title: Packages and Data Kits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dev/guides/packages-data-kits.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dev/guide/packages-data-kits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22a3c54c79b7a89a51f7785a4fb2fe9d3653d428d0767e95c06457fda733d6c9
products:
  - Data 360
---
# Packages and Data Kits

A package is a container to which you can add metadata components. It holds the set of related features, customizations, and schema that comprise your app. When packaging Data 360 metadata, you must add the metadata to a data kit, and then add the data kit to the package. Data kits streamline the package creation and installation process.

For Data 360, the metadata represents the definition of Data 360 components in the Data 360 org and not the data. For example, the metadata can represent the definitions of calculated insights, profiles, and data streams.

If you’re packaging both Data 360 metadata and Salesforce Platform metadata, create two separate packages: one for Data 360 metadata and one for all other metadata. Starting in Winter ‘25, including both Data 360 metadata, and non-Data 360 metadata in a single package isn’t allowed.

## Using Data Kits for Data 360 Metadata

To package Data 360 metadata components, first add the components to a data kit. Then add the data kit to a package. The package is then used to install the Data 360 components in a different org. A package can contain one or more data kits.

You can’t add Data 360 metadata in an unlocked package.

## Unmanaged Packages and Managed Packages

Customer developers, that is, developers doing in-house development for their own Data 360 instance, use data kits with unmanaged packages to deploy metadata from a test org to a production org.

Salesforce partners who build apps and distribute them on AppExchange use managed packages to do both. Salesforce partners can develop apps for Data 360 customers.
For managed packages, make sure that the namespace is enabled for your organization. For more information, see [Create and Register Your Namespace](https://developer.salesforce.com/docs/atlas.en-us.252.0.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_create_namespace.htm)

## Locking and Unlocking Metadata in a Managed Package

All Data 360 feature metadata in a managed package is locked. As a package owner, you can control and protect the data kit metadata from unauthorized changes. After you install a package and deploy the data kit components, the components are locked. Subscribers can add components but can’t modify or delete any deployed mappings or components. If modifications are made to the deployed components, they’re overwritten when the data kit is redeployed.

## Available Data 360 Components in Data Kits

To find out which Data 360 components are packageable, see [Data 360 Extensibility Readiness Matrix](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_isv_readiness_data.htm).

## Available Metadata Components in Packages

For Data 360 components that aren’t available in data kits, you can add them to a package. To find out which components are available in packages, see [Metadata Components for Data 360 Cheat Sheet](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/component-cheatsheet.md). Also, check the [Metadata Coverage Report](https://developer.salesforce.com/docs/metadata-coverage).

**See Also**

- _Trailhead_: [Packaging and Data Kits in Data Cloud](https://trailhead.salesforce.com/content/learn/modules/packaging-and-data-kits-in-salesforce-cdp)
- _Help_: [Build and Share Data 360 Functionality](https://help.salesforce.com/s/articleView?id=data.c360_a_build_and_share_functionality.htm&type=5)
- _Help_: [Packaging in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_packaging_in_customer_360_audiences.htm&type=5)
