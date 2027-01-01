---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26d612a33673b43003ba78cb6276136ed28a8490004d9a54bb03caa8181ed72b
title: Which Objects Are Available for Experience Cloud Users in Loyalty Management?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_site_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_site_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fcb2c447651670a45ec5e8b610b147e4d4cebcf8be29b00821391bcd10a8956
description: Experience Cloud site users and guest users can access data from the loyalty program associated with the site. Determine which objects users can access, and grant only the permissions required for your business needs.
products:
  - Loyalty Management
release: "264"
---
# Which Objects Are Available for Experience Cloud Users in Loyalty Management?

Experience Cloud site users and guest users can access data from the loyalty program associated with the site. Determine which objects users can access, and grant only the permissions required for your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled</td></tr></tbody></table>

## Profile and Permission

Assign one of these Experience Cloud profiles:

- Customer Community Login
- Customer Community
- Customer Community Plus
- Customer Community Plus Login
- Channel Partner Community
- Partner Community
- Partner Community Login

Then, assign the Loyalty Management permission set.

## Object Access

Based on your loyalty program's site requirements, you can create a custom profile based on one of the Experience Cloud profiles and give the site users access to:

    
| Object | Read | Create | Edit | Delete |
| --- | --- | --- | --- | --- |
| Loyalty Program | Yes | \- | \- | \- |
| Loyalty Program Currency | Yes | \- | \- | \- |
| Loyalty Tier Group | Yes | \- | \- | \- |
| Loyalty Tier | Yes | \- | \- | \- |
| Journal Type | Yes | \- | \- | \- |
| Journal SubType | Yes | \- | \- | \- |
| Loyalty Program Member | Yes | Yes | Yes | Yes |
| Loyalty Member Currency | Yes | Yes | Yes | Yes |
| Loyalty Member Tier | Yes | Yes | Yes | Yes |
| Loyalty Program Group Member Relationship | Yes | Yes | Yes | Yes |
| Promotion | Yes | Yes | Yes | Yes |
| Loyalty Program Badge | Yes | Yes | Yes | Yes |
| Benefit Type | Yes | Yes | Yes | Yes |
| Benefit | Yes | Yes | Yes | Yes |
| Loyalty Tier Benefit | Yes | Yes | Yes | Yes |
| Voucher Definition | Yes | Yes | Yes | Yes |
| Loyalty Program Partner | Yes | Yes | Yes | Yes |
| Loyalty Partner Product | Yes | Yes | Yes | Yes |
| Loyalty Program Partner Currency | Yes | Yes | Yes | Yes |
| Loyalty Program Partner Promotion | Yes | Yes | Yes | Yes |
| Loyalty Program Partner Ledger | Yes | Yes | Yes | Yes |
| Loyalty Program Partner Ledger Summary | Yes | Yes | Yes | Yes |
| Loyalty Program Partner Prepaid Pack | Yes | Yes | Yes | Yes |
| Loyalty Program Member Promotion | Yes | Yes | Yes | Yes |
| Loyalty Program Member Badge | Yes | Yes | Yes | Yes |
| Voucher | Yes | Yes | Yes | Yes |
| Member Benefit | Yes | Yes | Yes | Yes |
| Loyalty Membership Lifecycle | Yes | Yes | Yes | Yes |
| Transaction Journal | Yes | Yes | Yes | Yes |
| Loyalty Ledger | Yes | Yes | Yes | Yes |