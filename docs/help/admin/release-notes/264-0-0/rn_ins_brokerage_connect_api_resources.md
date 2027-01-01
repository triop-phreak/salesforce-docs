---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 840b37ce858e94bb5798207f685f945c34f9c9b48cc4a2c40c60e2445f4f3a94
title: New Connect REST APIs in Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ins_brokerage_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ins_brokerage_connect_api_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad2e084e48035f1ae8ca6adbefbf6f477f6cb2190f5e22e901f2d8efb7917c9
description: Manage insurance policies at scale by creating draft endorsements, completing endorsements, issuing, and reinstating multiple policies in bulk. Preview rolled-up premium amounts for a draft insurance policy without persisting changes.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Brokerage

Manage insurance policies at scale by creating draft endorsements, completing endorsements, issuing, and reinstating multiple policies in bulk. Preview rolled-up premium amounts for a draft insurance policy without persisting changes.

Create draft endorsement of multiple insurance policies in bulk

Make a POST request to the new `/connect/insurance/brokerage/policies/bulk-endorse-draft` resource.

New request body: Insurance Policy Bulk Field Map Input Representation

New response body: Insurance Policy Bulk Response

Complete endorsement of multiple insurance policies in bulk

Make a POST request to the new `/connect/insurance/brokerage/policies/bulk-endorse` resource.

New request body: Insurance Policy Bulk Input

New response body: Insurance Policy Bulk Response

Issue multiple insurance policies in bulk

Make a POST request to the new `/connect/insurance/brokerage/policies/bulk-issue` resource.

New request body: Insurance Policy Bulk Input

New response body: Insurance Policy Bulk Response

Reinstate multiple insurance policies in bulk

Make a POST request to the new `/connect/insurance/brokerage/policies/bulk-reinstate` resource.

New request body: Insurance Policy Bulk Field Map Input Representation

New response body: Insurance Policy Bulk Response

Preview rolled-up premium amounts for a draft insurance policy

Make a POST request to the new `/connect/insurance/brokerage/policies/policyId/premium-preview` resource.

New request body: Premium Preview Input

New response body: Premium Preview Response