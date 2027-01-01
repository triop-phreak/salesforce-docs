---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e2409a999cbab8259efa79e7e171cedc1d1de2bb65920ef9a0d886f9a65919
title: Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5160f60cb7f66af2c71c74fcde0c1560254c3c5946d10606b583cdf5322950c4
description: Use Identity Verification to verify the identity of a customer or their authorized representative. Protect a customer’s personally identifiable information (PII) when processing requests, preventing its unauthorized use and complying with data regulations. A customer service representative can verify a caller’s identity by asking them preset questions and locating their profile in the customer database. You can choose which details a person must provide to prove their identity, such as a social security number, birth date, email, or phone number.
products:
  - Insurance
release: "264"
---
# Identity Verification

Use Identity Verification to verify the identity of a customer or their authorized representative. Protect a customer’s personally identifiable information (PII) when processing requests, preventing its unauthorized use and complying with data regulations. A customer service representative can verify a caller’s identity by asking them preset questions and locating their profile in the customer database. You can choose which details a person must provide to prove their identity, such as a social security number, birth date, email, or phone number.

The identity verification process relies on identity verification objects and flows, which can be customized to meet your business needs.

- **[How Identity Verification Works in Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_how_identity_verification_works_in_insurance.htm&release=264.0.0&type=5)**  
    How a call center agent verifies a caller’s identity depends on whether you want the agent to verify just the caller or both the caller and the person they represent.
- **[Components of Identity Verification in Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_components_of_identity_verification_in_insurance.htm&release=264.0.0&type=5)**  
    The Identity Verification feature consists of Identity Verification objects, Engagement Interaction objects, and Identity Verification flows.
- **[Verify an Insurance Customer and Their Representative](https://help.salesforce.com/s/articleView?id=ind.insurance_verify_insurance_customer_and_their_representative.htm&release=264.0.0&type=5)**  
    Verify a customer's identity before processing their requests involving sensitive information, and store details about the interaction. If an engagement is about someone other than the customer, you can perform verification for both people.