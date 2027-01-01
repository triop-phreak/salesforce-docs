---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2893305c6bbbb71bd5997fd18b5f944d6ca8beb1c6e7e20e7ddc9a6bb1a8e9d
title: Insurance Policy Out of Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_out_of_sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_out_of_sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b6a34426249e096e2d7f68cf7feafc2f14cf953c53559b5c163f134fa72a986
description: Perform a backdated change on a policy in the past, current, or future policy term, even when another policy version with an effective date later than the endorsement date already exists. When policyholders or insurance brokers issue an out-of-sequence policy endorsement, the changes automatically apply to all future policy versions to maintain consistency.
products:
  - Insurance
release: "264"
---
# Insurance Policy Out of Sequence Endorsement

Perform a backdated change on a policy in the past, current, or future policy term, even when another policy version with an effective date later than the endorsement date already exists. When policyholders or insurance brokers issue an out-of-sequence policy endorsement, the changes automatically apply to all future policy versions to maintain consistency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform</td></tr></tbody></table>

Performing an out-of-sequence endorsement follows the same steps as a normal endorsement. You request changes to your policy, review the quote, and apply the endorsement. The difference is that out-of-sequence endorsement also identifies and updates future versions of your policy that are impacted by the change, based on the effective date you selected.

Supported out-of-sequence-endorsement usecases

- Future term policies – Out-of-sequence endorsement applies changes to policies that are already renewed for a future term. For example, if you add a vehicle to the current policy, the renewed version also reflects the change.
- Past term policies – Out-of-sequence endorsement applies corrections to past versions of a policy. For example, if you fix an address from a past effective date, the correction carries forward into all later versions.

How normal endorsements work

When users click Modify Policy in the active policy version, the flow calls the createQuote IA to generate an endorsement quote. After users update the quote and click Endorse Policy, the flow calls the endorsePolicy IA to create a new policy version with the applied changes.

How out-of-sequence endorsements work

OOSE follows the same steps as a normal endorsement. The difference is that changes made with an effective date earlier than existing versions also impact future versions of the policy. Users need visibility into these impacted versions before moving forward with an endorsement. This functionality isn’t available out of the box. A custom flow is required to display the impacted versions, give users the necessary context before quote creation, and determine whether the action should use the endorsement invocable action or the OOSE invocable action.

- **[Set Up Out Of Sequence Endorsement Flows](https://help.salesforce.com/s/articleView?id=ind.insurance_out_of_sequence_endorsement_set_up_flow.htm&release=264.0.0&type=5)**  
    Configure flows to support Out-of-Sequence Endorsements (OOSE). Create a Modify Policy flow to show impacted policy versions before generating an endorsement quote, and update the Endorse Policy flow so it calls the correct invocable action depending on whether the endorsement is normal or OOSE.