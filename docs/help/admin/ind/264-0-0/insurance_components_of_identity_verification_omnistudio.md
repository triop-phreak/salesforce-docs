---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 364efd88ba86ae2fd0bd34257e06de29da3335d7364b45014b49b2d8815a1515
title: Components of Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_components_of_identity_verification_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_components_of_identity_verification_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee640a9c146c7426f425ed56ec7e946ccc2af67a7915cfc9ec84872684dc2153
description: The Identity Verification feature consists of Identity Verification objects, Engagement Interaction objects, and identity verification flows.
products:
  - Insurance
release: "264"
---
# Components of Identity Verification

The Identity Verification feature consists of Identity Verification objects, Engagement Interaction objects, and identity verification flows.

Identity Verification is built on these objects:

- Identity Verification Process Definition - Use this object to link the configuration to the flow.
- Identity Verification Process Detail - Use this object to configure search function and to set the minimum number of additional verifying questions.
- Identity Verification Process Field - Use this object to set up verifying questions.

An Identity Verification Process Field record looks up to an Identity Verification Process Details record, which in turn looks up to Identity Verification Process Definition record. Each process definition record can have multiple process detail records associated with it. Similarly, each process detail record can have multiple process field records. The flow templates derive their configuration from these objects.

The Engagement Interaction, Engagement Attendee, and Engagement Topic objects are required with the Verify Customer Identity and the Verify Linked Caller Identity flow templates. These objects store details of an interaction between a call center agent and a customer.