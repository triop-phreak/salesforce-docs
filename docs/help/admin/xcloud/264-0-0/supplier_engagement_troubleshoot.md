---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944d3c034339cf0a0dd9f23a0af46bab150c3cbc0af09e46084e90740d6b9521
title: Troubleshoot Supplier Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 857b627c4000cdee92f9df7967d5dd7aa37eb3a2093f56be893261509f6499f3
description: Use Object Manager, Supplier Preferences, and the supplier portal's Experience Builder to diagnose common Supplier Engagement issues.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Troubleshoot Supplier Engagement

Use Object Manager, Supplier Preferences, and the supplier portal's Experience Builder to diagnose common Supplier Engagement issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

## A Supplier Can't Access the Portal

Confirm the supplier's contact has a portal user with a Power Partner or Partner Community base license and the External Supplier Management User License permission set license assigned. Confirm the portal site is active and the supplier's account has visibility to their own Supplier and Sustainability Scorecard records.

## New Fields Don't Appear for a User

New Sustainability Scorecard fields aren't added to page layouts automatically. Add the field to the page layout in Object Manager, and for portal users, confirm the field is also selected in the wizard step's field configuration in Experience Builder.

## Scorecard Status Doesn't Update

Confirm the supplier completed and submitted the Review & Submit step rather than only saving progress on an earlier step. A scorecard only moves to Complete on submission of the final step.