---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28b39575f0b6d24934a55f71e84d33c2babb63b721bc9fdc86f866c2848d2f3
title: Prevent Billing Errors with Billing Type Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_brokerage_billing_type_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_billing_type_validation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86006f8b5a4463555ac5676411cc713a3a66e43022c62540b076d0574f9c9357
description: Specify whether the carrier or the broker bills the policy when you issue it. Configure which billing types you can send to billing in setup. If a policy's billing type isn't eligible, Send to Billing is hidden in the UI, and the API returns an error. If you don't configure eligible billing types, Send to Billing stays available for every billing type.
products:
  - Cross Cloud
release: "262"
---
# Prevent Billing Errors with Billing Type Validation

Specify whether the carrier or the broker bills the policy when you issue it. Configure which billing types you can send to billing in setup. If a policy's billing type isn't eligible, Send to Billing is hidden in the UI, and the API returns an error. If you don't configure eligible billing types, Send to Billing stays available for every billing type.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud and Insurance Brokerage are enabled.

**When:** This feature is available starting the week of August 3, 2026.

**How:** Define eligible billing types in setup. Add field-level security for Billing Type on the policy so that users can set it at issuance. Billing Type is now required on the policy—if it isn't set, Send to Billing doesn't work. The billing type carries forward to later lifecycle services after issuance.