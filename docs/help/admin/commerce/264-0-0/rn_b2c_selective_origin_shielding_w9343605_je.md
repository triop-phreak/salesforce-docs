---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17c24b69e0d12f7ffa9e6fbb5c64c17b105637b1d8d27dc47f64e02c872f3a3d
title: Selective Origin Shielding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_selective_origin_shielding_w9343605_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_selective_origin_shielding_w9343605_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 294e17495896ba78c074db9099a2736667af0fd5d4ce809193a73909087b2841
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

Who: SOS is enabled by default for all new customer realms created after June 14 2021.

How: Review your current implementation for calls that are intentionally made with direct IP for our PODs or if you’re using host names dot format for \*.demandware.net. For example, production.\*.demandware.net (http://production.xxx.demandware.net/).

To avoid impact caused by this change, switch these calls to use your vanity host name.

For more information, contact Commerce Cloud Support.