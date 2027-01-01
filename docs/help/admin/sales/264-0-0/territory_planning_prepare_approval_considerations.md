---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf2c41bd07e946d8461c492f6738187826c0b55b5313059791a1a6721e8bd76c
title: Alignment Approval Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_prepare_approval_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_approval_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66b3ae71a3d24ada2e86eb32f947abfc738f13f7fef5bbc8103e7e23143794eb
description: Consider tradeoffs between different methods for approving alignments in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Alignment Approval Methods

Consider tradeoffs between different methods for approving alignments in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

## Salesforce as Your Approval Method

This method restricts access to alignments among designated stakeholders and requires approvals in the sequence that you define. You specify who can access alignments submitted for approval. Also, the Salesforce method requires:

- An approval process for the Territory Planning Alignment object.
- Territory Planning licenses for everyone added to the approval process.
- Salesforce Enterprise, Performance, Unlimited, or Developer editions.

In addition, when using the Salesforce method, Territory Planning:

- Prevents edits to submitted and approved alignments.
- Doesn’t provide the option to revoke approved alignments.
- Prompts stakeholders to request access to submitted alignments when they don’t already have access.

## Territory Planning as Your Approval Method

This method gives unlimited access to all alignments for anyone who can approve them, regardless of order. Anyone you designate for approving alignments has full access to all alignments in Territory Planning.