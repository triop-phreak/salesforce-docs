---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5800661a98ed8c253a6936679b09217526576a12b4f38e7d991bbf6a7250c7da
title: Managing Multi-Region Accounts in Own from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_multi_region_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_multi_region_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f30075d9e2d16e289165c30de56486d62a910cd8b2488be29c83ccef3e9f3bf
description: Provision and link multi-region Own accounts by using the same Master Admin email in each region. Invite users to linked regions with the same email for one credential set, and follow recovery guidance for separate account errors.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Managing Multi-Region Accounts in Own from Salesforce

Provision and link multi-region Own accounts by using the same Master Admin email in each region. Invite users to linked regions with the same email for one credential set, and follow recovery guidance for separate account errors.

Where possible, we change noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Provision Multi-Region Accounts

Users don't create new Own accounts from a self-signup page. Instead, contact Salesforce by using the form at [salesforce.com/company/contact-us](https://www.salesforce.com/company/contact-us/).

After the Sales Order is signed and approved, Salesforce sets up the account. Backend provisioning registers the Master Admin and sends a welcome email to the Master Admin.

Users get access only through the welcome email that Own sends after account setup is complete.

For multi-region access, Own centralizes authentication across linked regions, so users use one set of credentials across the regions where admins add them.

## Adding Regions

Add a secondary region by completing the Salesforce sales provisioning workflow for that region. Own doesn't add regions through a self-service flow.

To add the new region to an existing Own account, provide the same Master Admin email during Salesforce sales provisioning. When the Master Admin email matches, region linking is automatic during provisioning.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important A different Master Admin email during provisioning creates a region in a separate account, not a linked one.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important If provisioning creates separate accounts by mistake, contact your account team.

After linking a region, the Master Admin or Admin invites users to the region. Each user accesses only the regions to which they're invited. Wait for invitation acceptance and credential setup, before inviting the same email address to another linked region.

## Linked-Region Account Structures

A single-region account before you link a secondary region.

![Single region Own account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/platform_o_multi_region_diagram1.png)

Two linked regions in one Own account under shared multi-region management.

![Two linked regions in one Own account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/platform_o_multi_region_diagram2.png)

## Best Practices and Limitations

Use one consistent Master Admin email when provisioning all regions to ensure they link into one multi-region Own account.

Own doesn't support merging two accounts with different master admins in different regions into a single Platform account.

Only the Master Admin in one region serves as the Master Admin in a different region.

Multiple accounts with one master admin exist only across different regions.

Align password expiration and password history policies across all linked regions.

Apply consistent IP restrictions across all linked regions, or remove restrictions from all regions, to avoid accidental account lockouts.

#### See Also

- [Sign Up and Sign In to Own from Salesforce Platform](https://help.salesforce.com/s/articleView?id=platform.platform_o_sign_up_and_in.htm&release=264.0.0&type=5 "Sign up for an Own from Salesforce Platform account. Sign in using Single Sign-On (SSO) or a password. Manage account security by resetting or changing your password and unlocking your account if it's blocked.")