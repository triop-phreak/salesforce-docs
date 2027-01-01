---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 789fe193411ba248656bf64544fac8a9004ddb91a8d24e5522f6cb61f343b7e5
title: Components of Identity Verification in Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_components_of_identity_verification_in_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_components_of_identity_verification_in_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0f0aefefcade823c51ccf2323d621811b112566d7ded2ec84d04931279c38b7
description: The Identity Verification feature consists of Identity Verification objects, Engagement Interaction objects, and Identity Verification flows.
products:
  - Insurance
release: "264"
---
# Components of Identity Verification in Insurance

The Identity Verification feature consists of Identity Verification objects, Engagement Interaction objects, and Identity Verification flows.

Identity Verification is built on these objects:

- Identity Verification Process Definition: Use this object to link the configuration to the flow.
- Identity Verification Process Detail: Use this object to configure the search function and to set the minimum number of additional verifying questions.
- Identity Verification Process Field: Use this object to set up verifying questions.

An Identity Verification Process Field record looks up to an Identity Verification Process Details record, which in turn looks up to an Identity Verification Process Definition record. Each process definition record can have multiple process detail records associated with it. Similarly, each process detail record can have multiple process field records. The flow templates derive their configuration from these objects.

The Engagement Interaction, Engagement Attendee, and Engagement Topic objects are required with the Insurance: Verify Caller Identity Flow flow templates. These objects store details of an interaction between a call center agent and a customer.

For detailed setup and configuration steps, see [Identity Verification](https://help.salesforce.com/s/articleview?id=ind.fsc_identity_verification.htm&type=5) in the Common Features Guide.