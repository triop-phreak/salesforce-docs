---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ebebed14404b2a3ac5e2d6bb6ec1d201b8bee11832d890c00358167ad1c910f
title: Changed Connect REST APIs in Insurance Policy Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_policy_admin_changed_connect_api_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_policy_admin_changed_connect_api_requests.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d809c79f1129065d50b617d3aeb7d490d01f7a7fdefa6ea397db082ef9d70484
description: Calculate billing while issuing, endorsing, and renewing insurance policies, including multi-root policy management, when Career Billing is enabled in your org.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST APIs in Insurance Policy Administration

Calculate billing while issuing, endorsing, and renewing insurance policies, including multi-root policy management, when Career Billing is enabled in your org.

## Insurance Policy Administration

Enable Career Billing as part of insurance policy management so that users can calculate billing while issuing, endorsing, renewing, and reinstating policies, including multi-root policy management. These request bodies have this new property.

Endorse Policy Input, Issue Policy Input, Reinstate Policy Input, Renew Policy Input

`billingRecord`—Insurance policy billing details to calculate billing during policy issuance, endorsement, renewal, reinstatement, and multi-root policy management. Required for Issue Policy Input if Career Billing is enabled in your org; optional for all other operations.