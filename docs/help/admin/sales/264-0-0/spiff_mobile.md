---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6005107eb2626c2a0b44111e5518d24859b1692b3f39700407a4c9e712230fc
title: Mobile App for Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e894f4a390aaa4671d509323c40add1f60f82a6b8f9bfac007ccf8b79a3f6436
description: View commission details on the go with the Salesforce Spiff app for mobile devices.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Mobile App for Salesforce Spiff

View commission details on the go with the Salesforce Spiff app for mobile devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Installing the App

To install the app, scan the code.

![QR code for installing the Spiff mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_mobile_qr.png)

## Login Location

When you sign in to the mobile app, tap **Change Location**, enter the appropriate location depending on your region, and tap **Continue**. To identify the correct subdomain to use, refer to the domain in your invitation email, or the login URL from your Spiff administrator. The environment identifier is the part of the domain immediately before .spiff.com in the browser address bar.

- If you’re in the US, enter us1 or us3 for the subdomain.
- If you’re in Europe, enter eu1 for the subdomain.
- If you’re in the United Kingdom, enter eu2 for the subdomain.
- If you’re in Australia, enter ap1 for the subdomain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note If your company has turned on multi-factor authentication (MFA) in Spiff company settings, you might be required to provide multiple verification factors when logging in.

## Limitations

The mobile app has a few limitations.

- If you have multiple plans, the app shows the first alphabetical plan. To select a different plan, click the plan name.
- The app shows one statement period at a time.
- If you have multiple statement metrics, swipe to view each metric. The app doesn't support payout rule metrics.

## Deals Tab

The Deals tab in the Commissions view shows all deals, regardless of payout rule, with the most recent deal listed first.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note The Commissions view can have a different name depending on your company's Spiff settings.

When a deal is affected by a line-by-line rule only, the deal shows the payout value. ‌If a deal is affected by a lump-sum rule, the individual commission value can’t be calculated ‌and shows a blank value. If the total deal amount is available, that amount appears below the payout value. Tap on a deal for more details.

![Details of a deal in the Spiff mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_mobile_deals.png)

## Payout Rules Tab

The Payout Rules tab in the Commissions view shows payout rules associated with the selected plan. Tap on a payout rule for more details about the rule, including all the details affected by the rule. If the payout rule is a lump-sum rule, only the total commission amount is available.

![Details of a payout rule in the Spiff mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_mobile_payout.png)

## Statements

The app shows a banner when a statement is ready for approval.

![Banner in the Spiff mobile app, showing the option to approve a statement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_mobile_approve.png)

A statement is frozen when approval is requested. If an admin unfreezes a statement, the approval process starts over.

The banner shows other messages when the statement is waiting on other approvals or when all approvers have approved the statement.

## Language

To change the app's display language, go to your profile, tap **Edit Profile**, and then tap **Language**.