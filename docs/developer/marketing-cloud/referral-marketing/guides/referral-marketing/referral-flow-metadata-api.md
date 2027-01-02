---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1e9842046854b528586cfdcaff3db2b48273ac882679d49b3552baf6c27e7b5
title: Flow for Referral Marketing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03adc583cfa9d07e9494d3273ca9fbb728bcb9d9d7c14dd64376a2a7496e8b0d
products:
  - Marketing
---

# Flow for Referral Marketing

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Referral Marketing exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall metadata type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Referral Marketing include `processReferralEvent`—Create referral event records when an advocate refers a friend, or when referred friends sign up or make a purchase. This value is available in API version 60.0 and later.|

