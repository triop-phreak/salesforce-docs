---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2453373f38c88019bef4ded074a485742528398a2e05fa17d035d53affdfe3
title: Create Rule Evaluation Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_crt_rule_evltn_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_crt_rule_evltn_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a425628127aa069496d68d0e14877c89834419dfb82ecaf047dfe8b6992ae7e
description: Define actions for rule evaluation outcomes by using auto-launched flows to automate tasks such as sending emails when a rule evaluates to true or false.
products:
  - Insurance
release: "264"
---
# Create Rule Evaluation Actions

Define actions for rule evaluation outcomes by using auto-launched flows to automate tasks such as sending emails when a rule evaluates to true or false.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

Create actions for scenarios when a rule evaluates to true and when it evaluates to false. Claim workflow rules support only auto-launched flows for rule evaluation actions. For example, you can configure an auto-launched flow with the Send Email core action to send a success email when the rule evaluates to true and a failure email when it evaluates to false.

In this example, the admin sets up a flow to trigger a success email when the rule evaluates to true.

1. From Setup, in the Quick Find box, search for and select **Flows**.
2. Click **New Flow** and select **Start from Scratch**.
3. Click **Next**.
4. Select **Auto Launched Flow (No Trigger)** and click **Create**.
5. In Flow Builder, add a new **Send Email** action element.
6. Provide the label and API name for your flow and specify email content and recipients.
7. Save your changes.
8. Activate the flow.