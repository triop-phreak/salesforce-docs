---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 862f4d0e551e18ecfd03772f547253bfac0e084751d851bac12d3f6f369a77d8
title: Deploy Industries CPQ in LWC with Standard OmniStudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad02a03dc686987d225e57488c5adfe458e38a83ecb340c812a02e22c998d67
description: This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Deploy Industries CPQ in LWC with Standard OmniStudio

This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.

Before You Begin

- Install or upgrade to Spring '22 or later release. See [CME Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US) and [Upgrade Guide for CME](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US).
- Install the Puppeteer module so that OmniScripts, Integration Procedures, and FlexCards are activated after migration. See [Configure LWC OmniScript and FlexCard Activation and Compilation](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_lwc_omniscript_and_flexcard_activation_and_compilation.htm&type=5&language=en_US).
- If you want to know which OmniStudio objects your Salesforce org is using, see [Does Your Org Use Custom or Standard Objects?](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&type=5&language=en_US)

The LWC deployment can take one and a half hours or longer.

Industries CPQ in LWC doesn't support the following features:

- Multi-Language Support
- Right-to-Left text
- The Collapsible Hierarchy setting. This setting is supported starting in Winter '23.
- Newport Design System

To deploy the Industries CPQ in LWC, follow the steps given below:

1. [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=ind.comms_install_idx_workbench.htm&release=264.0.0&type=5 "To deploy the Industries CPQ in LWC, you must first install and configure IDX Workbench for a new repository.").
2. [Download and Migrate Industries CPQ DataPacks to Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_industries_cpq_datapacks_to_salesforce_org.htm&release=264.0.0&type=5 "Download the Industries CPQ static resource files. Then, extract and add them to your IDX Workspace folder.").
3. [Make the Discount Field Visible to Administrators](https://help.salesforce.com/s/articleView?id=ind.comms_make_the_discount_field_visible_to_administrators.htm&release=264.0.0&type=5 "To deploy Industries CPQ in LWC, you must make the Discount field on the Opportunity Product object visible to system administrators.").
4. [Make the Order Name and Opportunity fields Visible to Administrators](https://help.salesforce.com/s/articleView?id=ind.make_the_order_name_and_opportunity_fields_visible_to_administrators.htm&release=264.0.0&type=5 "To deploy Industries CPQ in LWC, you must make the Order Name and Opportunity fields on the Order object visible to system administrators.").
5. [Turn Off Level-Based Cart Refreshing](https://help.salesforce.com/s/articleView?id=ind.comms_turn_off_level_based_cart_refreshing.htm&release=264.0.0&type=5 "To use the Industries CPQ in LWC, you must disable the setting for the level-based approach to Cart refreshing.").
6. [Troubleshoot the Deployment for Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_troubleshoot_the_deployment_for_industries_cpq_in_lwc.htm&release=264.0.0&type=5 "If Flexipages fail to migrate after redeploying, update the publish options for the Flexcard mentioned in the error message.").

See Also

- [Create Sales Catalogs and Catalog Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_create_sales_catalogs_and_catalog_relationships.htm&language=en_US)
- [Add Multisite Custom Record Types to Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_add_multisite_custom_record_types_to_industries_cpq_in_lwc.htm&release=264.0.0&type=5 "To use the Lightning Web Components interface for Industries CPQ, create UI containers for the group member types that Industries CPQ support by default. The group member types include quote records, service accounts, and subscriber accounts. Also, make the Opportunity field visible to users.")
- [Workaround for Non-Working Actions in Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_workaround_for_non_working_actions_in_industries_cpq_in_lwc.htm&language=en_US)