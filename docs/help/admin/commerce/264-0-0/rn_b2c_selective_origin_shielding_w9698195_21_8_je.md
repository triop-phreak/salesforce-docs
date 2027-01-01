---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fcee94b1bee9530f3ff32260e968b639637c91369f04fcdd2d354e4a6d43503
title: Selective Origin Shielding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_selective_origin_shielding_w9698195_21_8_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_selective_origin_shielding_w9698195_21_8_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8272d537dc4da85e0d1dcb32dc140c51c22352d628169a08351bbf3fd92e637a
description: To restrict access to PODs not originating from the Commerce Cloud content delivery network (eCDN) and increase site security and availability, we’re implementing selective origin shielding (SOS). SOS prevents bots from accessing the origin outside the eCDN.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Selective Origin Shielding

To restrict access to PODs not originating from the Commerce Cloud content delivery network (eCDN) and increase site security and availability, we’re implementing selective origin shielding (SOS). SOS prevents bots from accessing the origin outside the eCDN.

When: SOS is implemented in phases.

Phase 1: Net new customers (realms)–Target June 14, 2021

Phase 2: Roll out to all Dev instances–Target August 16, 2021.

Phase 3: Roll out to Prod instances for compliant customers starting mid-August, 2021 - mid-September, 2021.

Phase 4: Roll out to all Prod instances–Target September 13, 2021.

Who: Enforcement of SOS to all Production instances begins mid-August and is scheduled for completion by mid-September. All production instances reject all calls made to direct POD IPs and hostnames in the ‘dot’ format for \*.demandware.net. For example, production.\*.demandware.net.

Why: Selective Origin Shielding (SOS) restricts access to PODs not originating from the Commerce Cloud eCDN. SOS prevents bots from accessing the origin outside eCDN. SOS secures the origin by blocking traffic that doesn't originate from the Commerce Cloud eCDN from accessing our PODs directly.

For testing purposes, SOS is being enabled for all customer development realms.

How: Review your current implementation for calls that are intentionally made to direct POD IPs. To leverage using a vanity hostname (brand.com/www.brand.com), switch calls that use host names in the dot form for demandware.net (production.\*.demandware.net) or the dwgin.hostname.

For more information, contact Commerce Cloud Support.