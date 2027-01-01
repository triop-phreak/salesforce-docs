---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e513012886d73b136f8e9437cc51c4477e716fa01dd5b6d5b966d6cc7af5913
title: Risk Treatment for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_setup_work_with_risks_action_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_setup_work_with_risks_action_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c89232c63089623b7e639533eaf23fbc3215902f3db67e617bdccb046760406f
description: After a risk is scored, your team picks a strategy for handling it, such as mitigating the threat, accepting it, transferring it to a third party, or avoiding the activity that creates it. Each strategy can be associated with an Action Plan Template that turns the decision into a concrete set of tasks.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Risk Treatment for IT Compliance

After a risk is scored, your team picks a strategy for handling it, such as mitigating the threat, accepting it, transferring it to a third party, or avoiding the activity that creates it. Each strategy can be associated with an Action Plan Template that turns the decision into a concrete set of tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

When a risk is identified and scored, your organization must make a strategic decision on how to handle it. To accelerate this remediation phase, IT Service provides four out-of-the-box Action Plan Templates categorized under the "Compliance" plan type.

These templates correspond to standard industry risk treatment strategies. When attached to a risk record, they automatically generate the specific baseline tasks your IT team needs to execute that strategy.

## Mitigate (or Reduce) Risk

Use this template when you need to actively lower the threat's likelihood or impact to an acceptable level.

- When to use: The risk score is too high to ignore, but the underlying IT asset or business process is essential.
- What it does: Generates tasks focused on control identification and mapping. It prompts your team to either link existing safeguards from your Control Library to the risk or design and implement new protective measures (like deploying new security software or updating an incident response plan).
- Generated tasks:
    - Identify and link existing controls from the Control Library to the risk.
    - Design and implement new protective controls or technical safeguards.
    - Update related incident response procedures.
    - Schedule a follow-up evaluation to verify control effectiveness.

## Accept Risk

Use this template when the cost or effort of mitigating the risk outweighs the potential damage of the threat itself.

- When to use: The risk has a very low residual score, or leadership formally acknowledges the vulnerability and accepts the potential consequences.
- What it does: Generates tasks focused on documentation and continuous monitoring rather than active remediation. It ensures the risk is officially acknowledged, a rationale is recorded, and a future review date is set.
- Generated tasks:
    - Document the rationale for accepting the risk.
    - Capture formal sign-off from leadership.
    - Set the next review date for the accepted risk.
    - Monitor for changes that could shift the risk posture.

## Transfer Risk

Use this template when your organization wants to shift the financial or operational impact of the risk to a third party.

- When to use: You cannot fully mitigate the risk internally, but you can protect the business from the fallout.
- What it does: Generates tasks focused on external vendor management or legal safeguards, such as purchasing specialized cyber liability insurance or outsourcing the vulnerable IT process to a certified third-party vendor.

## Avoid Risk

Use this template when a threat is simply too severe to accept, and it cannot be adequately mitigated or transferred.

- When to use: The vulnerability poses a critical, unacceptable danger to the organization.
- What it does: Generates tasks focused on completely discontinuing the activity that creates the risk. This might involve retiring a legacy server, decommissioning an outdated application, or halting a specific business process entirely.

- **[Create a Risk Treatment Plan for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_risk_treatment.htm&release=264.0.0&type=5)**  
    Decide how your team will respond to a risk and put a plan in motion. Create a treatment plan to attach an Action Plan Template, kicking off the tasks your team needs to mitigate, accept, transfer, or avoid the risk.