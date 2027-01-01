---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd76b70ccd8b41b51e480eb81f8fdca462257db625d2b83c0a3f2197533c9160
title: Identity Verification for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab192a5ee97ee7c9adeabb5249b19c0c2bb5d4a5ac46b86d55c2c58d53594933
description: Lets customer service reps confirm the identity of a customer or authorized representative before processing a request that involves personally identifiable information (PII).
products:
  - Manufacturing
release: "264"
---
# Identity Verification for Manufacturing Cloud

Lets customer service reps confirm the identity of a customer or authorized representative before processing a request that involves personally identifiable information (PII).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Before You Begin

Confirm the required licenses and feature settings before using the preconfigured flows:

- Verify Caller Identity: Requires the Service Console for Manufacturing permission set license and Service Console for Manufacturing.
- Verify Customer Identity: Requires the Industries Service Excellence permission set license and Service Console for Manufacturing.

When you enable Service Console for Manufacturing, Salesforce creates these metadata records:

- Identity Verification Process Definition: Sample Verification Flow for Manufacturing Service
- Identity Verification Process Details: ContactSearch
- Identity Verification Process Field: PhoneSearch, EmailSearch, ContactNameResult, AccountNameResult, ContactName, AccountName, Phone, and Email

To learn how to set up and configure identity verification, see [Identity Verification](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&language=en_US&type=5).

## Use Case

Customer service reps handle warranty claims, account changes, and service requests that involve sensitive customer data. Identity Verification provides a consistent process for confirming a caller's identity with preset questions and customer data.

**Impact:** Give customer service reps a configurable verification process that protects customer PII and helps prevent unauthorized access.

## Key Features

Identity Verification gives you a configurable process for confirming who you're dealing with:

- Preset verification questions: Ask defined questions and locate a matching customer profile.
- Configurable identity details: Choose required details such as Social Security number, birth date, email address, or phone number.
- Configurable objects and flows: Adapt identity-verification objects and flows to business requirements.
- Preconfigured flows: Use or configure Verify Caller Identity and Verify Customer Identity.

#### See Also

- [Salesforce Call Center](https://help.salesforce.com/s/articleView?id=service.cti_overview.htm&type=5&language=en_US)