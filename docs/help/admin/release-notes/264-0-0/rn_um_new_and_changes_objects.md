---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fe6276d50fd3a973ea94537f9d383725ca84b55188de2d3544deba682f64232
title: New and Changed Objects in Usage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_um_new_and_changes_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_um_new_and_changes_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c452342fd188f02d1b26ff9975002a521e753b6fa04e41f95f46750a22029d21
description: Review the fields that are removed in Usage Management and update your integrations to use the corresponding objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Usage Management

Review the fields that are removed in Usage Management and update your integrations to use the corresponding objects.

**REMOVED: The UsageAggregationPolicy, ChargeForOverage, RatingFrequencyPolicy, and DrawdownOrder fields on the existing TransactionUsageEntitlement object are deprecated in API version 65.0 and will be removed in a future version**

Instead, use the BindingObjectUsageResourcePolicy object.

**REMOVED: The UsageResourceBillingPolicy field on the UsageResource object is removed**

Deprecated in API version 65.0, the UsageResourceBillingPolicy field on the UsageResource object is removed in API version 67.0 and later. Instead, use the ProductUsageResourcePolicy or UsageResourcePolicy object.

REMOVED: The UsageResource and Product fields on the RatingFrequencyPolicy object are removed

Deprecated in API version 65.0, the UsageResource and Product fields on the RatingFrequencyPolicy object are removed in API version 67.0 and later. Instead, use the ProductUsageResourcePolicy or UsageResourcePolicy object.

REMOVED: The OverageChargeable field on the ProductUsageGrant object is removed

Deprecated in API version 65.0, the OverageChargeable field on the ProductUsageGrant object is removed in API version 67.0 and later. Instead, use the UsageOveragePolicy object.