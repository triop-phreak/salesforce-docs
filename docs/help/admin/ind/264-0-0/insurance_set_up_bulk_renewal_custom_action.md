---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 953e78c5afc84cf84b8f412ee0a8636659864eb4ee77bbfe94991303f0c07e37
title: Set Up Bulk Renewal by Using a Custom Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_renewal_custom_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_custom_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d1ba6e1b31bdfc0fbf1dc7c6d2171419d6f6ad62935d6561582cb3346b3c60d
description: Use a custom Apex action to renew specific policies outside the bulk job flow.
products:
  - Insurance
release: "264"
---
# Set Up Bulk Renewal by Using a Custom Action

Use a custom Apex action to renew specific policies outside the bulk job flow.

Implement a custom Apex action that filters and selects policies for renewal, and call the out-of-the-box renewInsurancePolicies invocation action for each policy. This method works well for renewing a small number of policies or retrying policies that failed during the bulk renewal process. While the custom action handles specific renewals, the batch framework supports high-volume processing with built-in features for monitoring, fetching bulk data from the database, batching of requests, notifications, and troubleshooting.