---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04139dd0ebcb01e611e3cc7c6c7929d39dd2b68d17492fa16c833a7dbeb007a0
title: New and Changed Connect REST APIs in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_claims_management_changed_connect_api_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_api_requests.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42b6780b87eb3d1b85959febec5794a8fe3824e45612813b696f4019b994d5d6
description: Use the new property in insurance to process policy limits for specific payment detail records associated with loss items during claim processing. Specify business-specific additional details when calculating the adjusted amount for a claim loss item or recalculating the adjusted amount for an existing claim coverage payment detail record. Improve claim settlement efficiency by processing payments in bulk for large volumes of Claim Coverage Payment Detail (CCPD) records.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect REST APIs in Insurance Claims Management

Use the new property in insurance to process policy limits for specific payment detail records associated with loss items during claim processing. Specify business-specific additional details when calculating the adjusted amount for a claim loss item or recalculating the adjusted amount for an existing claim coverage payment detail record. Improve claim settlement efficiency by processing payments in bulk for large volumes of Claim Coverage Payment Detail (CCPD) records.

## New Connect REST API

Process payments in bulk for claim coverage payment detail records

Make a POST request to the `/connect/insurance/claims/coverages/payment-details/bulk-pay` resource.

New request body: Bulk Pay Claim Coverage Payment Detail Input

New response body: Bulk Pay Claim Coverage Payment Detail Response

## Changed Connect REST API Request Bodies

These request bodies have these new properties.

Process Policy Limits Input

`paymentDetailId`—ID of the claim coverage payment detail record that's associated with the loss item to process the policy limits.

Calculate Adjustments Input

`additionalFields`—Additional standard or custom fields to calculate the adjusted amount for a loss item.

Recalculate Adjustments Input

`additionalFields`—Additional standard or custom fields to recalculate the adjusted amount for an existing payment detail record.

## Changed Connect REST API Response Body

This response body have this new property.

Insurance Policy Limit Current Standings Response

`parentPolicyCoverageId`—ID of the parent policy coverage of the specified policy coverage that's used for policy limit consumption calculation.