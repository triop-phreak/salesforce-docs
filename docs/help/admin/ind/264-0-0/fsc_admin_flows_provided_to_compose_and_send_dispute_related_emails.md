---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 179c91fef780caf40c771c398b29c965f0b6db7dff7c1fc927e8272b1ab44a15
title: Flows to Compose and Send Dispute-Related Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_flows_provided_to_compose_and_send_dispute_related_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_flows_provided_to_compose_and_send_dispute_related_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e06982af279c45022dbdfcecd4a4c8722bcb29c6ddc21bd4ae1ec6e85994024f
description: When a dispute record is created or a dispute item record is updated, the record-triggered flows associated with the records aren’t in the active state. For your dispute case owners to compose and send emails, you must activate the flows. The flows provided to compose and send dispute-related emails to customers are in the disputemanagement namespace.
products:
  - Financial Services
release: "264"
---
# Flows to Compose and Send Dispute-Related Emails

When a dispute record is created or a dispute item record is updated, the record-triggered flows associated with the records aren’t in the active state. For your dispute case owners to compose and send emails, you must activate the flows. The flows provided to compose and send dispute-related emails to customers are in the disputemanagement namespace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

This table lists the flows provided to compose and send dispute-related emails using Einstein Generative AI.

  
| FLOW LABEL | DESCRIPTION | DEFAULT STATUS |
| --- | --- | --- |
| Send Dispute Acknowledgement Email | When a dispute record is created, this flow orchestration creates a work item for the dispute case owner on the dispute record page. The dispute case owner reviews the dispute details and uses email composer to send an acknowledgment email to the customer who raised the dispute request. | Inactive |
| Send Dispute Item Closure Email | When a dispute item record status is set to Settled, this flow orchestration creates a work item for the dispute case owner on the dispute item record page. The dispute case owner reviews the dispute item details and uses email composer to send a dispute item closure email to the customer who raised the dispute request. | Inactive |
| Compose and Send Email | When a dispute record is created or when a dispute item’s status is changed to Settled, this screen flow allows a dispute case owner to open an email composer and use the prebuilt email prompt templates to compose and send emails. | Active |
| Get Dispute and Dispute Item Details | This prompt flow retrieves the details of the dispute item records related to a dispute record and returns those details, along with the dispute record details, to the associated email prompt template as prompt instructions. | Active |