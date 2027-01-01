---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d331548309710ac9149da88a7c5d98f199e91bdc745844f5bcac399cdcb180b2
title: Build and Test Data 360 Configurations in Scratch Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_enable_scratch_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_enable_scratch_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1951ebaf26f016f59b46931861d6b2ef3dd2cddd8ec1282e2323a9023327ea3
description: Build and test Data 360 configurations alongside your core CRM metadata in isolated, disposable scratch orgs. Data 360 usage in scratch orgs costs fewer credits than equivalent production usage and appears with your production usage on the production card in Digital Wallet.
products:
  - Cross Cloud
release: "264"
---
# Build and Test Data 360 Configurations in Scratch Orgs

Build and test Data 360 configurations alongside your core CRM metadata in isolated, disposable scratch orgs. Data 360 usage in scratch orgs costs fewer credits than equivalent production usage and appears with your production usage on the production card in Digital Wallet.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions. It isn't available in Government Cloud. You can create a scratch org from a Professional Edition Dev Hub, but the scratch org is provisioned as a Developer Edition org.

**When:** This functionality is available starting in late October 2026.

**How:** In your production org, enable Data 360 for scratch orgs, and ensure that Dev Hub is enabled. Add the CustomerDataPlatform feature flag to your scratch org definition file, and then use your Dev Hub to create the scratch org. Scratch orgs with Data 360 expire after 7 days by default.

#### See Also

- [_Salesforce Developers_: Scratch Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs.html)
- [_Salesforce Help_: Data 360 in a Scratch Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_scratch_orgs.htm&language=en_US)