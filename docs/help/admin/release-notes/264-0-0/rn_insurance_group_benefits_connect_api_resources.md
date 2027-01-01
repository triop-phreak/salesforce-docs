---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f8f91c7875fc02a1073228b3569d230632ad46abd13f4793931f9256e34da75
title: New Connect REST APIs in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_connect_api_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b3e6f8d177b6cf0af08bfd0a69acd74852010bd04b7086e1b372993ed593bdd
description: Use the Group Benefits Connect APIs to support end-to-end group insurance workflows, including census, quote, contract, and policy lifecycle management. The APIs also support post-insurance operations, such as policy and contract endorsements and renewals, helping accommodate individual life events, changes in carrier offerings or regulations, and ongoing benefits administration.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Group Benefits

Use the Group Benefits Connect APIs to support end-to-end group insurance workflows, including census, quote, contract, and policy lifecycle management. The APIs also support post-insurance operations, such as policy and contract endorsements and renewals, helping accommodate individual life events, changes in carrier offerings or regulations, and ongoing benefits administration.

Add or update members and their plan selections during enrollment

Make a POST or PATCH request to the `/connect/insurance/group-censuses/censusId/members-with-plans` resource.

New request body: Members With Plans Input

New response body: Members With Plans

Apply contract endorsement changes to affected member policies

Make a POST request to the `/connect/insurance/group-censuses/censusId/policies/actions/apply-contract-adjustment` resource.

New request body: Insurance Group Endorsement Input

New response body: Insurance Group Endorsement

Apply or revert member-level quote overrides

Make a POST or DELETE request to the `/connect/insurance/quote-line-items/rootQliId/overrides` resource.

New request body: Member Overrides Input

New response body: Member Overrides

Deep clone a group census to reuse quoting-phase data for enrollment

Make a POST request to the `/connect/insurance/group-censuses/censusId/actions/deep-clone` resource.

New request body: Group Census Deep Clone Input

New response body: Group Census Deep Clone

Generate an endorsement or renewal quote from a group insurance contract

Make a POST request to the `/connect/insurance/contracts/contractId/actions/generate-quote` resource.

New request body: Insurance Create Quote From Contract Input

New response body: Insurance Create Quote From Contract

Generate a census from an insurance contract's policies

Make a POST request to the `/connect/insurance/contracts/contractId/actions/generate-census` resource.

New request body: Insurance Generate Census Input

New response body: Insurance Generate Census

Update a group census from an insurance contract's policy enrollments and endorsements

Make a PATCH request to the `/connect/insurance/contracts/contractId/actions/refresh-census` resource.

New request body: Insurance Refresh Census Input

New response body: Insurance Refresh Census

Generate or update group census members from an insurance contract's policies

Make a POST request to the `/connect/insurance/contracts/contractId/actions/upsert-members` resource.

New request body: Insurance Generate and Refresh Census Members Input

New response body: Insurance Generate and Refresh Census Members

Generate contract-level transaction details for a group benefits contract over a specified date range

Make a POST request to the `/connect/insurance/contracts/contractId/actions/generate-transactions` resource.

New request body: Insurance Contract Transactions Generation Input

New response body: Insurance Contract Transactions Generation Response

Map group census fields to relink quote and contract references

Make a POST request to the `/connect/insurance/group-censuses/censusId/actions/map-fields` resource.

New request body: Group Census Field Mapping Input

New response body: Group Census Field Mapping

Issue a contract from a quote

Make a POST request to the `/connect/insurance/contracts/actions/issue` resource.

New request body: Insurance Issue Contract Input

New response body: Insurance Issue Contract

Endorse a contract by creating a new contract version from a quote

Make a POST request to the `/connect/insurance/contracts/actions/endorse` resource.

New request body: Insurance Contract Endorse Input

New response body: Insurance Contract Endorse

Renew a contract by creating a renewed contract version from a quote

Make a POST request to the `/connect/insurance/contracts/actions/renew` resource.

New request body: Insurance Contract Renewal Input

New response body: Insurance Contract Renewal

Submit a bulk mid-term adjustment (MTA) to change members' plans in a group census

Make a POST request to the `/connect/insurance/group-censuses/censusId/policies/member-plan-adjustment` resource.

New request body: Insurance Group Adjustment Input

New response body: Insurance Group Adjustment

Renew group census members' policies under a renewed contract

Make a POST request to the `/connect/insurance/group-censuses/censusId/policies/actions/renew` resource.

New request body: Insurance Group Renewal Input

New response body: Insurance Group Renewal

Compare prices across a group census for financial-impact analysis

Make a POST request to the `/connect/insurance/group-censuses/censusId/price-comparisons` resource.

New request body: Insurance Price Comparison Input

New response body: Rate Comparison