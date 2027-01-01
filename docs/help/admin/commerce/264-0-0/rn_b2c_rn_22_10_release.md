---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ae41d41bfe612310c9e255065dae417c89a5eadc0aa7ddf97cceabb5da4c9ff
title: 22.10 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_22_10_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_22_10_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d345399e4b37f9c401a8abea243804433a5a8b73c1b29d18e2175ed59325fea
description: The B2C Commerce 22.10 release occurs Sept. 29, 2022 through Oct. 27, 2022.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 22.10 Release

The B2C Commerce 22.10 release occurs Sept. 29, 2022 through Oct. 27, 2022.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, [download](https://org62.my.salesforce.com/sfc/p/000000000062/a/3y000001pugd/PD4LmpMfPzm_Hhbu0tFNHNOwrct0oOwR0eAy8Bg6Z44) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[beforePOST\_v2 replaces the dw.ocapi.shop.basket.beforePOST Hook](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_22_10_basket_beforepost_mc.htm&release=264.0.0&type=5)**  
    With the OCAPI 22.10 release, `dw.ocapi.shop.basket.beforePOST_v2` replaces the nonfunctional `dw.ocapi.shop.basket.beforePOST` hook.
- **[Negative Allocation Amounts in PUT/PATCH /inventory\_lists/{}/product\_inventory\_records/{} Are Disallowed](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_22_10_negative_allocation_mc.htm&release=264.0.0&type=5)**  
    With the OCAPI 22.10 release, the `PUT /inventory_lists/{}/product_inventory_records/{}` and `PATCH /inventory_lists/{}/product_inventory_records/{}` resources no longer allow a negative allocation amount to be passed in. A constraint has been added to the ProductInventoryRecordAllocation.
- **[Configure eCDN Zones for Staging Instances](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_config_ecdn_zones.htm&release=264.0.0&type=5)**  
    You can now configure eCDN zones for staging instances using the new CDN API. Create an eCDN zone and certificate or implement an existing custom certificate. You can upload customer certificates to test Salesforce Commerce APIs. You can also configure vanity host names for staging instances on eCDN.
- **[Origin Shielding Phase 3](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_origin_shielding_phase3_a.htm&release=264.0.0&type=5)**  
    To protect from bots and other malicious attacks on your environment, demandware.net lockdown (Origin Shielding Phase 3) blocks all traffic that doesn’t originate from the Commerce Cloud eCDN from accessing Commerce Cloud. All calls accessing PROD and DEV instances that aren’t internal to the Commerce Cloud ecosystem are rejected.
- **[Let Admins Self-Provision Order Integration](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_self_provision_order_integration.htm&release=264.0.0&type=5)**  
    Business Manager administrators can now self-provision and activate order integration.
- **[Shopper Context API Enhancement](https://help.salesforce.com/s/articleView?id=commerce.shopper_context_api.htm&release=264.0.0&type=5)**  
    The Shopper Context API has been enhanced to support the following:
- **[TikTok for Business Integration on Salesforce Commerce Cloud](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_tiktok_for_busi.htm&release=264.0.0&type=5)**  
    The TikTok for Business Commerce Cloud integration enables centralization of product catalog synchronization and optimizing audience engagement with TikTok users.
- **[Authorize Agents to Assist Shoppers with the Trusted Agent on Behalf Service](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_taob.htm&release=264.0.0&type=5)**  
    Shopper Login and API Service (SLAS) now supports an authorization method called trusted agent on behalf (TAOB).
- **[Secondary Instance Group Sandbox Stop Function is Deprecated](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_stop_sig_deprecated.htm&release=264.0.0&type=5)**  
    The ability to STOP sandboxes in a Secondary Instance Group (SIG) environment is now deprecated in Control Center. Stopping a SIG sandbox has no benefit. This deprecation doesn't apply to On-Demand Sandboxes (ODS).