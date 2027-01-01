---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9633fc4eeacf7da5e2ba460ef311a90aec908136941ccacea821443122ab39a
title: Identity Verification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/identity_verification_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.identity_verification_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46bdf3db391ad09906f7138d9140856231c68ea571a188ebad6f5ea1c3bee173
description: The flow templates for identity verification are designed to help organizations obey regulations that protect sensitive information.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Identity Verification Flows

The flow templates for identity verification are designed to help organizations obey regulations that protect sensitive information.

 
| Flow | Purpose |
| --- | --- |
| Verify Customer Identity V2 | Verifies the identity of a customer before a CSR or CCA can process the customer’s request and saves the customer verification data for auditing purposes. |
| Verify Customer Identity Base V2 | Verifies the identity of a customer before a CSR or CCA can process the customer’s request and, if a record ID is passed into the flow, saves the customer verification data for auditing purposes. Also, gives you the option to add the flow to a Lightning record page or to the utility bar based on your business requirements. |
| Verify Linked Customer Identity V2 | Verifies the identity of a customer after a CSR or CCA has verified the identity of the customer’s authorized representative. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note To run an identity verification flow, you must have the required identity verification process setup records.