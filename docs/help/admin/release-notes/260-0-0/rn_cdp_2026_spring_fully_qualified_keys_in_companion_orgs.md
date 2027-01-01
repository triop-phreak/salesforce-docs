---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130fccfabf351ca1b82a4490f7d600eb0055745529fd923df4cbe28e00e56850
title: Use Fully Qualified Keys for Data Differentiation in Companion Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_fully_qualified_keys_in_companion_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_fully_qualified_keys_in_companion_orgs.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b0ed0ce0648b0ed49243b9ec18ef9bc6f4753b1f0ce5bccf6ed6d8992558589
description: You can now use fully qualified keys (FQK) within companion orgs and use the associated filtering to differentiate data in companion orgs. Previously, this feature was only available in home orgs. Companion orgs function as child branches to a central home org and enable large enterprises to process and share data from a single Data 360 instance. A fully qualified key, also referred to as a "key qualifier," acts as a specific tag or signature that you can add to a data stream to help differentiate overlapping or duplicate data.
release: "260"
---
# Use Fully Qualified Keys for Data Differentiation in Companion Orgs

You can now use fully qualified keys (FQK) within companion orgs and use the associated filtering to differentiate data in companion orgs. Previously, this feature was only available in home orgs. Companion orgs function as child branches to a central home org and enable large enterprises to process and share data from a single Data 360 instance. A fully qualified key, also referred to as a "key qualifier," acts as a specific tag or signature that you can add to a data stream to help differentiate overlapping or duplicate data.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**How:** [Configure A Key Qualifier Field](https://help.salesforce.com/s/articleView?id=data.c360_a_add_or_view_key_qualifier.htm&type=5&language=en_US) in your home org. Then wait at least 10 minutes for the companion org to sync with the home org.