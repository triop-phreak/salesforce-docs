---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4bc96a5e511093bd00c404f4fbcfa7badafbc4d56f7321a5ec2576ae18074fa
title: Deploy Industries CPQ in LWC for Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_deploy_industries_cpq_in_lwc_for_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_for_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88b2f24da0f95fac2668a1e75f21eb7acf80d1c33d02e4ebd405c84c66375e7
description: To use the LWC interface for Industries CPQ, you must migrate the Industries CPQ datapacks, a process that converts the resources to FlexCards. Also turn off the level-based cart refresh (LevelBasedApproach) and make the Industries CPQ app visible.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Deploy Industries CPQ in LWC for Winter '22

To use the LWC interface for Industries CPQ, you must migrate the Industries CPQ datapacks, a process that converts the resources to FlexCards. Also turn off the level-based cart refresh (LevelBasedApproach) and make the Industries CPQ app visible.

Before You Begin

- Install or upgrade to Winter '22. See [CME Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US) and [Upgrade Salesforce Industries Communications, Media, and Energy&#160;Applications Package to Winter '22](https://help.salesforce.com/s/articleView?id=ind.comms_t_upgrade_vlocity_communicationsmediaand_energy_applications_package_towinter22_128475.htm&language=en_US).
- Install the Puppeteer module so that OmniScripts, Integration Procedures, and FlexCards are activated after migration. See [Configure LWC OmniScript and FlexCard Activation and Compilation](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_lwc_omniscript_and_flexcard_activation_and_compilation.htm&type=5&language=en_US).

Use this procedure for CME Winter '22. For Spring '22, see [Deploy Industries CPQ in LWC with Standard OmniStudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&release=264.0.0&type=5 "This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.") and [Deploy Industries CPQ in LWC with Managed Package Omnistudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&release=264.0.0&type=5 "This section applies to customers deploying Managed Package runtime components, regardless of whether they have an Omnistudio license. For these customers, the runtime components are added to a custom object. It also applies to customers who have an Omnistudio license and are using the standard runtime CPQ; in this case, the components are added to a standard object.").

Both new installations and upgrades to Winter '22 require completing these procedures. The LWC deployment can take one and a half hours or longer.

Currently, Industries CPQ in LWC doesn't support these features:

- Multi-Language Support
- Right-to-Left text
- The Collapsible Hierarchy setting
- Newport Design System

After you complete these deployment procedures, set up catalog categories and relationships so that you can use a hierarchy in the catalog for the Cart in LWC. See [Create Sales Catalogs and Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_create_sales_catalogs_and_catalog_relationships.htm&language=en_US).

1. [Install IDX](https://help.salesforce.com/s/articleView?id=ind.comms_install_idx.htm&release=264.0.0&type=5 "To deploy the Industries CPQ in LWC, you must first install and configure IDX Workbench for a new repository.").
2. [Copy Datapacks to Migrate](https://help.salesforce.com/s/articleView?id=ind.comms_copy_datapacks_to_migrate.htm&release=264.0.0&type=5 "For the second step to deploy the Industries CPQ in LWC, download the Industries CPQ static resource files. Then, extract and add them to your IDX workspace folder.").
3. [Migrate the Datapacks into Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.comms_migrate_the_datapacks_into_salesforce_org_2.htm&release=264.0.0&type=5 "For the third step to deploy the Industries CPQ in LWC, migrate the Industries CPQ files. This procedure converts the resources to FlexCards and uploads them to your Salesforce org.").
4. [Turn Off Level-Based Cart Refreshing](https://help.salesforce.com/s/articleView?id=ind.comms_turn_off_level_based_cart_refreshing.htm&release=264.0.0&type=5 "To use the Industries CPQ in LWC, you must disable the setting for the level-based approach to Cart refreshing.").