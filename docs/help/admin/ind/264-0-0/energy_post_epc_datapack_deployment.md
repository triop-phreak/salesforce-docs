---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 202abc3d793cbd43cd524c6e48d6059f7bff012056a2c3b85217fca53c483893
title: Post EPC Datapack Deployment for Customer Acquisition Managament
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_post_epc_datapack_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_post_epc_datapack_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48b44600f3b6a2c432c339834a1f1905d80ec93d0d6f61440d9310583118d6db
description: Perform the following steps after deploying the EPC datapack to your org.
products:
  - Energy and Utilities
release: "264"
---
# Post EPC Datapack Deployment for Customer Acquisition Managament

Perform the following steps after deploying the EPC datapack to your org.

## Activate pricing plan steps from default pricing plan.

The following pricing plan steps in the default pricing plan need to be activated after deploying CAM EPC datapack:

- Rating - Boiler Age
- Rating - Risk Area
- TaxRating

## Run maintenance jobs

Run these standard administrative maintenance jobs and EPC jobs.

- [Install Default Vlocity Objects and Layouts](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&language=en_US)
- [Create Default Pricing Variables and Bindings](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&language=en_US)
- [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&language=en_US)
- [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&language=en_US) with the option **Delete Old Data** selected.
- [Refresh Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_refresh_platform_cache_full.htm&language=en_US)

## Set up Industries Configure Price Quote (CPQ)

For orgs that use Standard OmniStudio Content, see [Deploy Industries CPQ in LWC with OmniStudio Disabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&language=en_US).

For orgs that use Standard OmniStudio Content and Runtime, see [Deploy Industries CPQ in LWC with OmniStudio Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US).