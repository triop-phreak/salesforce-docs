---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbf30bc9f9d594fcc1f2be627fea56408e5e4a94d17bb30d5a2c62619bd497c0
title: Partner Deal Registration Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/partner-deal-registration-overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.partner-deal-registration-overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65b8b396a4f42e35e3bff58e34090c795c7345d26d512ae6f3eaad5c9588ec7e
description: Partner Deal Registration lets partner users submit deals on the partner site and lets channel managers review, approve, or reject submitted deals in Salesforce.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Deal Registration Overview

Partner Deal Registration lets partner users submit deals on the partner site and lets channel managers review, approve, or reject submitted deals in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Cloud with Deal Registration for Partners enabled in Salesforce Go.</td></tr></tbody></table>

Partner users submit a deal from the partner site. Salesforce creates a lead, runs duplicate checks, and routes the submission to channel managers through the approval flow and the Orchestration Work Guide component.

The process has four stages: submission, duplicate review, approval or rejection, and partner notification.

## What Salesforce Creates Automatically

- Partner Deal Registration lead process
- Partner Deal Registration lead record type
- A partner-facing deal registration flow
- An approval flow
- An approver notification flow

These assets are created out of the box when you enable the feature.

You still complete manual setup, including lead statuses, profile assignments, record page configuration, duplicate rule behavior, and report installation.

- **[Partner Deal Registration Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.partner-deal-registration-prerequisites.htm&release=264.0.0&type=5)**  
    Before you turn on Partner Deal Registration, verify that Partner Cloud setup, approver routing, and lead page requirements are in place.
- **[Set Up Partner Deal Registration](https://help.salesforce.com/s/articleView?id=xcloud.setup-partner-deal-registration.htm&release=264.0.0&type=5)**  
    Enable Partner Deal Registration and complete required manual configuration for lead statuses, lead process, record type assignment, and user experiences.
- **[Add B2B Referral Code to Deal Registration](https://help.salesforce.com/s/articleView?id=xcloud.add-b2b-referral-code.htm&release=264.0.0&type=5)**  
    If your org uses B2B referrals, add referral code capture to the Partner Deal Registration flow.
- **[Install Deal Registration Reports](https://help.salesforce.com/s/articleView?id=xcloud.install-deal-registration-reports.htm&release=264.0.0&type=5)**  
    Install the prebuilt Deal Registration report folder in Salesforce Go to track submission volume, outcomes, and duplicate activity.