---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441bdbde7bb521b4f5e760c02987be1cb86d5ece78476c095cf405ae83f6a83a
title: Manage an Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_an_out_of_sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_out_of_sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac78d554c8280626a22e17e21c74ee37a87d2d4795297e4e41997e685594dd1
description: An out-of-sequence endorsement is a modification to a policy with an effective date that is earlier than the effective date of another endorsement already bound on the policy. All the backdated changes are automatically applied on top of future policy versions within and across the policy terms.
products:
  - Insurance
release: "264"
---
# Manage an Out-of-Sequence Endorsement

An out-of-sequence endorsement is a modification to a policy with an effective date that is earlier than the effective date of another endorsement already bound on the policy. All the backdated changes are automatically applied on top of future policy versions within and across the policy terms.

For example, you issue a policy and add an endorsement 1 with an effective date of 7/1/2023. Now, if you create another endorsement transaction with an effective date of 3/1/2023, the transaction is out of sequence. ![Example: Out of Sequence Endorsement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/oose_example.png)

Once an out of sequence is performed on a policy, all the future versions in the timeline of the policy are updated to reflect the change.

As part of the Out-of-Sequence Endorsement, you can:

- Perform backdated modifications to a policy within and across (past and future) the policy term. For multi policy terms,
    
    - Out-of-sequence endorsement can be performed for up to five years in the past and up to 15 policy versions.
    - Out-of-sequence endorsement can be performed for up to one year in future and up to three future policy versions.
- Apply the backdated changes automatically to future versions.
- Enable out of sequence endorsement for internal agents using lightning web component.
- Generate the Out-of-Sequence Changed/Endorsed transaction for the period impacted due to out-of-sequence endorsement.
- Enable out-of-sequence endorsement for internal agents using the lightning web component.
- Enable out-of-sequence endorsement for external agents, brokers, and policyholders using the [InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5 "Use this service to initiate an out-of-sequence endorsement for a given policy.") service.

Enable the out of sequence endorsement setting and modify the policy to create an out of sequence endorsement.

- **[Prerequisites for Out-of-Sequence Endorsement](https://help.salesforce.com/s/articleView?id=ind.insurance_prerequisites_for_out-of-sequence_endorsement.htm&release=264.0.0&type=5)**  
    Review these prerequisites and considerations to set up and create an out-of-sequence endorsement.
- **[Configure an Out-of-Sequence Endorsement](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_out_of_sequence_endorsement.htm&release=264.0.0&type=5)**  
    Configure the custom setting that enables the out-of-sequence endorsement support in your Lightning Web Component.
- **[Issue an Out-of-Sequence Endorsement Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_out_of_sequence_policy.htm&release=264.0.0&type=5)**  
    The workflow kicks off when users attempt to create an endorsement with an effective date that is before the effective date of another transaction already bound on the policy.
- **[Subscribe to the InsAsyncJobStatusNotification Event](https://help.salesforce.com/s/articleView?id=ind.insurance_subscribe_to_the_insasyncjobstatusnotification__event.htm&release=264.0.0&type=5)**  
    Out-of-sequence endorsement works asynchronously after you initiate the policy issuance with the new modifications. After an out-of-sequence endorsement completes, an event is published. Subscribe to these events to support additional custom notification types, such as sending emails to the customers.
- **[Get the Status of an Async Out-of-Sequence Endorsement](https://help.salesforce.com/s/articleView?id=ind.insurance_get_the_status_of_an_async_out-of-sequence_endorsement.htm&release=264.0.0&type=5)**  
    Use InsPolicyService:getOutOfSequenceEndorsementStatus to retrieve the current status of an out-of-sequence-endorsement async job.