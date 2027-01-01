---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83778dee28ea87f982bb54575340a5a5bd18e221e2e274eeb637f436734064a5
title: Considerations for Migrating Attribute-Based Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_considerations_for_migrating_attribute_based_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_considerations_for_migrating_attribute_based_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c31c681882364293e8349a784beb67c5ed6295c6a4a3c32f2d70e236a6bd1083
description: To prevent hash mismatch issues when you migrate attribute-based adjustment records across Salesforce orgs, follow this process.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Migrating Attribute-Based Adjustments

To prevent hash mismatch issues when you migrate attribute-based adjustment records across Salesforce orgs, follow this process.

Always deploy records in the following order:

- Attribute Based Adjustment Rules
- Attribute Adjustment Conditions
- Attribute Based Adjustments

Migration and batching guidance

- When migrating records by using Data Loader or APIs, move all Attribute Adjustment Condition records for the same parent Attribute Based Adjustment Rule in one batch.
- Do not split child condition records for the same parent rule across parallel batches. Parallel insertion can produce hash conflicts and can prevent adjustments from being applied.
- If you use bulk processing, keep parent-child dependencies intact and preserve sequence. Child records must be inserted after their parent records.

Validation guidance

There is no single automated validation that checks all migrated records at once. Validate migrated records in the Pricing Operations Console before completing deployment.

Troubleshooting

In some cases, adjustments do not apply after migration even when record configuration appears correct and the decision table is refreshed. This can happen when there's a hash mismatch. To troubleshoot and resolve a hash mismatch:

1. Compare the hash generated in Revenue Cloud Ops Console and the hash value of the Attribute Adjustment Conditions record. If the hashes don't match, the records are out of sync.
2. To fix the mismatch, open any affected Attribute Adjustment Condition record and save it without making any changes. Saving the record regenerates the parent hash.

After saving, run a validation transaction to confirm the adjustment is applied as expected.