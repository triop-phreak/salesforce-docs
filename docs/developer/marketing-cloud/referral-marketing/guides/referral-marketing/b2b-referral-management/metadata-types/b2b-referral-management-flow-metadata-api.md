---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69f9ada89477facd0d3f93c649c9fd8d8339c9198affcde8f726a6ae63c3b371
title: Flow for B2B Referral Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/b2b-referral-management/metadata-types/b2b-referral-management-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/b2b-referral-management-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2bb49e93e58d84c7d85e38c10920622317e42ff61fc5586cd54adbe301a4ddf
products:
  - Marketing
---

# Flow for B2B Referral Management

Represents the metadata associated with a flow. Use Flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

B2B Referral Management exposes additional actionType values for the FlowActionCall Metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for B2B Referral Management include `enrollAdvocateB2bReferralProm` —Enroll an existing or new customer as an advocate for a referral promotion. Available in API version 64.0 and later. Or `processB2bReferralEvent`—Create referral event records when an advocate refers a friend, or when referred friends sign up or make a purchase. Available in API version 64.0 and later.|

