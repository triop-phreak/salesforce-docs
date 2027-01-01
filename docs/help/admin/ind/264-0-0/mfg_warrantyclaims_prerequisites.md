---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2590c946bea40c2169650f69d1f7aea8e58eed902b05cc920b92190a5cc52ccf
title: Prerequisites for Using the Warranty Claims Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca48c6cb342993ea75e745197d990d5af499c6d71aae6ba73b5c9fcab8e482e8
description: Review these prerequisites before you deploy and use the Warranty Claims prebuilt app.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Using the Warranty Claims Prebuilt App

Review these prerequisites before you deploy and use the Warranty Claims prebuilt app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- To enable claim creation, give users these permission sets in Setup.
    - Warranty Lifecycle Management Psl
    - Omnistudio Admin
    - Claims Management Foundation
- To create a claim for a damaged asset, create a warranty claim.
- To review standard warranties and assign additional warranties, create Warranty Term and Product Warranty Term records.
- To use the Warranty Claim prebuilt app on an Experience Cloud site, external users require the Partner Community or the Customer Community Plus license. Because standard sharing is available with only Customer Community Plus and Partner Community licenses, the Warranty Claim prebuilt app doesn’t work for external users with the Customer Community license. See [Share CRM Data in an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_sharing_CRM_data_cheatsheet.htm&type=5&language=en_US).