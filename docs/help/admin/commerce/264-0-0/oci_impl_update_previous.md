---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c282c0dc8cb783974a4bcaf26225cfa3062fad5d4989f0f151a15c88befabfe9
title: Update Salesforce Omnichannel Inventory from the Previous Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_update_previous.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_update_previous.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e628ba1e5ccc1133efe0fc036e19337161bafb33753fcb46ac7f6f3a7d29599f
description: To update an existing Salesforce Omnichannel Inventory implementation, follow these instructions along with the setup steps.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Update Salesforce Omnichannel Inventory from the Previous Version

To update an existing Salesforce Omnichannel Inventory implementation, follow these instructions along with the setup steps.

## Update Process

1. Familiarize yourself with Salesforce Omnichannel Inventory’s new and changed features by reviewing the release notes.
2. Deactivate your existing standard flows. Make note of any customizations you made to them so you can recreate the customizations in the new versions.
3. Clone and activate the new standard flows, as described in the {insert link?} standard flows setup steps. Recreate your flow customizations.
4. Create an Actions & Recommendations deployment for any new service agent flows, and update it on the appropriate FlexiPage.
5. If you enable Salesforce state and country picklists, then the state and country code values in your inventory data must match state and country codes in your Salesforce picklists.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)
    
    Note For information about state and country picklists, see [Let Users Select State and Country from Picklists](https://help.salesforce.com/articleView?id=xcloud.admin_state_country_picklists_overview.htm&language=en_US) in Salesforce Help.