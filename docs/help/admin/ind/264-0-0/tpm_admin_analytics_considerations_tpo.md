---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d99ed543cdac75690a7905a14b407b43dff75ee4ff7b7cf2e1f197eb286350c
title: Considerations Before Predicting Uplift
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_considerations_tpo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_considerations_tpo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4967118ad7ff003ff493702163e44339386ea8ff2cc8a8df35b5de3c4751ed8
description: Before predicting uplift in TPM, consider these limitations related to promotion duration, product count, custom calendar, and custom periods.
products:
  - Consumer Goods
release: "264"
---
# Considerations Before Predicting Uplift

Before predicting uplift in TPM, consider these limitations related to promotion duration, product count, custom calendar, and custom periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Consider these limitations before you predict uplift in TPM:

- You cannot predict uplift for a promotion if it spans more than 13 periods or includes more than 200 products.
- If you’re using a custom calendar with your sales org, each time period can be only 7 days, and must align with the first day of the week and the first week of the year.