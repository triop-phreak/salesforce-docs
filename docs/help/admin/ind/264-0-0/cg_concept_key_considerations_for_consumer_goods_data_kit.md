---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa7c62bc88910a454d4b26e0acee5318bc3071f041177e843171c197e832fa4f
title: Key Considerations for Consumer Goods Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_key_considerations_for_consumer_goods_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_key_considerations_for_consumer_goods_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5835c757903afe99f216fa88e2462e541f20b9fb93fcd7a0b5127118f48fb28
description: Consumer Goods Cloud supports these data kits to install data model objects into Data 360.
products:
  - Consumer Goods
release: "264"
---
# Key Considerations for Consumer Goods Data Kit

Consumer Goods Cloud supports these data kits to install data model objects into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

- Retail eecution Base: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t8b000000uYHF](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t8b000000uYHF)
- Retail Execution Enhanced: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tHr000001St36](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tHr000001St36)
- Trade Promotion Management (TPM): [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t8b000001O2pY](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t8b000001O2pY)

These data kits are unmanaged packages and can’t be upgraded. Carefully review these considerations.

- To upgrade a Consumer Goods data kit, you must first uninstall the existing version and then install the new version.
- Before uninstalling the current data kit, document any customizations or modifications you've made. You can reapply those changes after installing the new version.
- Data kits deployed from unmanaged packages require you to manually remove all deployed components and their dependencies before uninstalling the package.
- The data kits share overlapping objects, so you can only install one data kit at a time. If you need to switch to a different data kit, you must first uninstall the existing one. If you require functionality from both Retail Execution and TPM, install Retail Execution Enhanced, as it includes the objects of both.
- The installation fails if another data kit in your org already includes a component with the same name as a component in the new data kit. To resolve this issue, remove the data kit with the duplicate component before attempting the installation again.
- If you're unable to delete a data kit due to dependencies, you need to manually create the required data mappings. For detailed guidance, see [TPM Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_cloud_mappings.htm&language=en_US&type=5) or [RE Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.cg_data_cloud_mappings.htm&release=264.0.0&type=5 "When you set up and Install the Consumer Goods Cloud Data Kit and deploy the data streams, you get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org.").