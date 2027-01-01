---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0736965ed79fd9d09bbdc2de1a8de4318edfc045897f3f11ed0eba8097288c4a
title: Changed Metadata Types in Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_changed_metadata_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_metadata_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fb8343ad8da371d94bec6e0e8c499bd385ca62962c669d5aad5a235edb72f1c
description: Enable billing forecasts by deploying and retrieving the org-level setting with Metadata API. Preview future invoice lines before posting to validate ramps, uplifts, amendments, and cancellations in advance.
products:
  - Cross Cloud
release: "264"
---
# Changed Metadata Types in Billing

Enable billing forecasts by deploying and retrieving the org-level setting with Metadata API. Preview future invoice lines before posting to validate ramps, uplifts, amendments, and cancellations in advance.

## Metadata Type

Enable billing forecasts for your org

Use the new enableBillingForecast field on the existing BillingSettings metadata type.

#### See Also

- [_Revenue Cloud Developer Guide_: Billing Metadata API Types](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_metadata_api_parent.htm)