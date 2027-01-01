---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb52502f2deb7fad365bc6edeccca38658d8cfdd28952f6f5d242a770b4b108f
title: Best Practices for Bulk Policy Renewals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_bulk_renewal_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renewal_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ba090036dc22e935acc833c492d29e8aa23cda4a8a1e5269d38ab58595d1f91
description: Learn best practices and avoid common issues to run bulk policy renewal jobs efficiently.
products:
  - Insurance
release: "264"
---
# Best Practices for Bulk Policy Renewals

Learn best practices and avoid common issues to run bulk policy renewal jobs efficiently.

Do's:

- Validate all request-level input parameters before invoking the batch job. If any parameter is incorrect, all policies in the request fail with the same error, causing delays and failures.
- Assign a unique job identifier for each batch job request to simplify the monitoring and tracking of different batch job requests.
- If the batch request requires different inputs (for example, different PriceBooks based on product types), configure them in the batch job flow before invoking the renewInsurancePolicies action.
- Make sure that any required custom fields for renewal quote creation are populated in the pre-step flow. These fields must have corresponding object mappings in the context definition.

Don'ts:

- Don't change the effective start date and effective end date in the pre-processing flow. If they're changed in the context, these values aren't applied during renewal.
- Because the batch process is single-threaded, keep the flow lightweight to avoid performance issues during bulk renewal execution.