---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23fa8f823fbfa041e1acdb9aa32bbb9067c77e93d876824e2aa68f061bc08db6
title: Offers on Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa80e7c6b9eae867803cab04a22f77371251c5e5a6759ea4f28b90ce476845d1
description: Run offers on Experience Cloud sites for your logged-in customers and partners, or give site users the same guided experience that marketing managers use to create and manage offers.
products:
  - Marketing
release: "264"
---
# Offers on Your Experience Cloud Site

Run offers on Experience Cloud sites for your logged-in customers and partners, or give site users the same guided experience that marketing managers use to create and manage offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## View Eligible Offers

You can configure your Experience Cloud site to call the Eligible Offers API so authenticated site users see offers they are eligible for. Unauthenticated Experience Cloud users cannot see offers. To confirm what a member sees, define the user access from the user’s contact record. See [Set Up Record Access for Your Users](https://help.salesforce.com/s/articleView?id=platform.users_manage_sharing.htm&type=5&language=en_US).

## Create and Manage Offers from Your Experience Cloud Site

Give Experience Cloud site users the same guided experience that marketing managers use to build offers, right from an Aura or Lightning Web Runtime (LWR) site. To provide this experience, assign your site users the same permission sets that marketing managers use through a permission set license. See [Assign Permissions to Marketing Managers for Offer Management](https://help.salesforce.com/s/articleView?id=mktg.offers_marketing_managers_permission_sets.htm&type=5&language=en_US) and [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&type=5&language=en_US).

After a site user saves an offer or offer treatment, the record appears on the Offer or Offer Treatment record page, respectively, so that site users can track and manage everything they've created.