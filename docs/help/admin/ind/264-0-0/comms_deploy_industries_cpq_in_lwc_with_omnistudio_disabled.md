---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8da3b40d0d3dd8be4391719e6b64e474d9a8889a12f88e8618ce914b8072c6e9
title: Deploy Industries CPQ in LWC with Managed Package Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2057fb386193c8919c4cbfeda198e189dc24ab255483eacbc3cfef8354df6e6a
description: This section applies to customers deploying Managed Package runtime components, regardless of whether they have an Omnistudio license. For these customers, the runtime components are added to a custom object. It also applies to customers who have an Omnistudio license and are using the standard runtime CPQ; in this case, the components are added to a standard object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Deploy Industries CPQ in LWC with Managed Package Omnistudio

This section applies to customers deploying Managed Package runtime components, regardless of whether they have an Omnistudio license. For these customers, the runtime components are added to a custom object. It also applies to customers who have an Omnistudio license and are using the standard runtime CPQ; in this case, the components are added to a standard object.

Before You Begin

- Install or upgrade to Spring '22 or later releases. See [CME Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US) and [Upgrade Guide for CME](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US).
- Install the Puppeteer module so that Omniscripts, Integration Procedures, and Flexcards are activated after migration. See [Configure LWC Omniscript and Flexcard Activation and Compilation](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_lwc_omniscript_and_flexcard_activation_and_compilation.htm&type=5&language=en_US).
- If you want to know which Omnistudio objects your Salesforce org is using, see [Does Your Org Use Custom or Standard Objects?](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&type=5&language=en_US)

Use these procedures for Spring '22 and later releases.

Both new installations and upgrades require completing these procedures. The LWC deployment can take one and a half hours or longer.

Industries CPQ in LWC doesn't support these features:

- Multi-Language Support
- Right-to-Left text
- The Collapsible Hierarchy setting. This setting is supported starting in Winter '23.
- Newport Design System

After you complete these deployment procedures, set up catalog categories and relationships so that you can use a hierarchy in the catalog for the Cart in LWC. See [Create Sales Catalogs and Catalog Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_create_sales_catalogs_and_catalog_relationships.htm&language=en_US). For multi-site, create UI containers for the group member types. See [Add Multisite Custom Record Types to Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_add_multisite_custom_record_types_to_industries_cpq_in_lwc.htm&release=264.0.0&type=5 "To use the Lightning Web Components interface for Industries CPQ, create UI containers for the group member types that Industries CPQ support by default. The group member types include quote records, service accounts, and subscriber accounts. Also, make the Opportunity field visible to users.").

1. [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=ind.comms_install_idx_workbench_2.htm&release=264.0.0&type=5 "To deploy the Industries CPQ in LWC, you must first install and configure IDX Workbench for a new repository.").
2. [Copy Datapacks to Migrate](https://help.salesforce.com/s/articleView?id=ind.comms_copy_datapacks_to_migrate_3.htm&release=264.0.0&type=5 "For the second step to deploy the Industries CPQ in LWC, download the Industries CPQ static resource files. Then, extract and add them to your IDX workspace folder.").
3. [Migrate the Datapacks into Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.comms_migrate_the_datapacks_into_salesforce_org_3.htm&release=264.0.0&type=5 "For the third step to deploy the Industries CPQ in LWC, migrate the Industries CPQ files. This procedure converts the resources to FlexCards and uploads them to your Salesforce org.").
4. [Make the Discount Field Visible to Administrators](https://help.salesforce.com/s/articleView?id=ind.comms_make_the_discount_field_visible_to_administrators.htm&release=264.0.0&type=5 "To deploy Industries CPQ in LWC, you must make the Discount field on the Opportunity Product object visible to system administrators.").
5. [Make the Order Name and Opportunity fields Visible to Administrators](https://help.salesforce.com/s/articleView?id=ind.make_the_order_name_and_opportunity_fields_visible_to_administrators.htm&release=264.0.0&type=5 "To deploy Industries CPQ in LWC, you must make the Order Name and Opportunity fields on the Order object visible to system administrators.").
6. [Turn Off Level-Based Cart Refreshing](https://help.salesforce.com/s/articleView?id=ind.comms_turn_off_level_based_cart_refreshing.htm&release=264.0.0&type=5 "To use the Industries CPQ in LWC, you must disable the setting for the level-based approach to Cart refreshing.").
7. [Troubleshoot the Deployment for Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_troubleshoot_the_deployment_for_industries_cpq_in_lwc.htm&release=264.0.0&type=5 "If Flexipages fail to migrate after redeploying, update the publish options for the Flexcard mentioned in the error message.").

For help with actions that don't work as expected, see [Workaround for Non-Working Actions in Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_workaround_for_non_working_actions_in_industries_cpq_in_lwc.htm&language=en_US).

To create an Omnistudio component, such as an Omnistudio Data Mapper, Flexcard, Integration Procedure, or an Omniscript, see [Omnistudio Naming Conventions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_naming_conventions.htm&type=5&language=en_US).