---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 806524319e34501c212fced19a8d677d805c08ffcc8f8df199baad815d603135
title: Considerations for Einstein Key Accounts Identification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_key_accounts_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_key_accounts_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fc6e841cc5ccd6fc375b47de8486cf7d651d2edc82cb6b70bd8f9d98abf2069
description: Before you work with Einstein Key Accounts Identification, review these considerations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Einstein Key Accounts Identification

Before you work with Einstein Key Accounts Identification, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

- The training period for Einstein Key Accounts Identification can last up to 72 hours. The model continues to learn as data is updated.
- Account tiers and insights don’t work with person accounts. When the Einstein component appears on a person account page, it shows an error.
- The Einstein Key Account component can show up to four key factors at a time.
- To see tier rankings in a list view, an admin can create a public list view that includes the Einstein Account Tier field. Field-level security is set to visible by default, so users can also add the field to their preferred list views.
- The Einstein Account Tier field shows the value Not Available until enough data is available and a tier has been assigned.