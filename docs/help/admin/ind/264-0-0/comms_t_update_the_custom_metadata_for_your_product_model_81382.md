---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6271ff268a27e6a4247fe47ee380d3fb19de0ffedd9ed9ea8b929c2528dc1864
title: Update the Custom Metadata for Your Product Model (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_update_the_custom_metadata_for_your_product_model_81382.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_update_the_custom_metadata_for_your_product_model_81382.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5c51f4d3ebfd2de040adb9f820b326ade47a4f36e6c446a45acba935ec0770e
description: To enable the abstraction framework to access your product model, the custom metadata corresponding to your product model must be made available in your org. You can make your custom metadata available in your org in various ways.
products:
  - Communications
release: "264"
---
# Update the Custom Metadata for Your Product Model (Managed Package)

To enable the abstraction framework to access your product model, the custom metadata corresponding to your product model must be made available in your org. You can make your custom metadata available in your org in various ways.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

If you want to make a few changes to the existing custom metadata, you can update the metadata directly.

If you want to update metadata for a large number of records, enter all the custom metadata into a spreadsheet using [this template](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/AbstractionFrameworkCustomMetadata.csv). When you are done entering or updating your metadata, use a custom metadata loading tool to upload the custom metadata into your org. If you don't already have such a tool in your org, you can select and install an appropriate tool from App Exchange.

1. Go to Setup.
2. In **Quick Find**, enter Custom Metadata and click **Custom Metadata Types**.
3. Go to **VPLAbstractionLayerSetup** and click **Manage Records**.
    
    This page shows a long list of custom metadata records. Not all the records listed here are used by Multiplay Subscription Management. Also, many of these custom metadata records are part of the managed package and can't be updated directly.
4. Update the custom metadata records as required.
    
    Custom metadata records that aren't part of the managed package can be deleted, so these are the records that display a **Del** option. When in doubt, just click the name of the record. For records that are part of the managed package, on the record detail page, a banner is displayed informing you that this is a managed record. When no such banner is displayed, the record isn't part of the managed package and can be updated directly.
5. To update custom metadata records that are part of the managed package:
    1. Click the record that you want to edit.
    2. Click **Clone**.
    3. A new record is created and you can edit the fields. You must update the **IntegrationKey** value to ensure that it is unique. Make any other changes, as required, and then click **Save**.
6. To update custom metadata records that aren't part of the managed package, you can simply edit them as needed.