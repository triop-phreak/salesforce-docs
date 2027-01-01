---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c3d51e2b5e24a7d28223ef12f44e0f80e2a9a859b06066763149a76e8a45048
title: Changed Connect REST API Request Bodies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_changed_connect_api_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_api_requests.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1940653e8d36359dbd423e0ba663c0695e51a49dfd9d07ff6372a1737bea7a2a
description: Use the new properties in insurance to specify the sub-coverage during calculating adjustments for a loss item, provide either the date or both the date and time of reported loss. Simplify the policy renewal process in insurance brokerage by removing the requirement to explicitly specify whether a renewal is with the same carrier.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Connect REST API Request Bodies

Use the new properties in insurance to specify the sub-coverage during calculating adjustments for a loss item, provide either the date or both the date and time of reported loss. Simplify the policy renewal process in insurance brokerage by removing the requirement to explicitly specify whether a renewal is with the same carrier.

## Insurance Brokerage

This request body has a changed property.

Insurance Policy Renew Input

`sameCarrier`—This property is deprecated in API version 66.0 and later.

## Insurance Claims Management

These request bodies have these new properties.

Calculate Adjustments Input

`benefitName`—Name of the specific benefit or sub-coverage that's associated with the coverage, as defined in the product attribute mapping.

Claim Input

`claimLossDate`—Date when the loss occurred. This parameter doesn't accept time of reported loss.

Insurance Policy Limit Current Standings Input

`trackingDate`—Date on which insurance standing is evaluated.

## Insurance Quoting

These request bodies have these new and changed properties.

Product Rating Post Input

`rootProductCodes`—Root product codes that are used within the `ratingInputs` property to create rating result. Use the created rating results as the request body in the insurance product rating API to evaluate product rating.

Rating Options Input

`pricingProcedure`—This property is deprecated in API version 66.0 and later.