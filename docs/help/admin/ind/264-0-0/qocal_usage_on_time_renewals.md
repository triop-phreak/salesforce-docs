---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86b6d30e1b64a049ec424407b18b644d0e2bd394cea497628e2070f2d53f93aa
title: On-Time Renewals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_usage_on_time_renewals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_usage_on_time_renewals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c849ded20d39c13d5e289d194b5fc8fcbcc352be00cf7674b30353779305c3e
description: An on-time renewal starts a new term immediately after the current term ends, without a gap between terms.
products:
  - Revenue Cloud
release: "264"
---
# On-Time Renewals

An on-time renewal starts a new term immediately after the current term ends, without a gap between terms.

When the renewal uses catalog pricing, the renewal quote shows the applicable catalog rates and grant quantities. Previously negotiated base rates, tier rates, and grant quantities don’t automatically carry forward. To continue a customer’s negotiated terms, review the renewal quote and negotiate those values again before finalizing the quote.

Where rate and grant retention is available, setting the asset’s Pricing Source to Last Transaction carries forward the negotiated rates and original sold grant quantities instead. For details, see [Retain Negotiated Rates and Grants on Renewal](https://help.salesforce.com/s/articleView?id=ind.qocal_retain_negotiated_rates_and_grants_on_renewal.htm&release=264.0.0&type=5 "To keep a customer's negotiated usage terms on a renewal quote, set the asset's Pricing Source to Last Transaction before renewal. This configuration applies separately to each asset. If Pricing Source is blank or uses catalog pricing, the renewal quote uses active catalog rates and grants.").

On-time renewal extends the effective end date of the existing usage resource policy record associated with the asset and usage resource to cover the renewed term. This extension doesn’t preserve previously negotiated rates or grant quantities on a catalog-priced renewal quote.