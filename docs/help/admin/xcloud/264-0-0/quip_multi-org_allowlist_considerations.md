---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27cef02d045f86208717f737a80dbd57a6bab7ab5ef032351abe37a567cfa742
title: Multi-Org Allowlist Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_multi-org_allowlist_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_multi-org_allowlist_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aca18ce6d82821af20949b7d0b006042ba947059f182ba84d1688d14a8118cc1
description: When setting up your Salesforce org allowlist in the Quip Admin Console, keep these allowlist action considerations in mind. Also, some actions have more considerations that are described in their reference topics.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Multi-Org Allowlist Considerations

When setting up your Salesforce org allowlist in the Quip Admin Console, keep these allowlist action considerations in mind. Also, some actions have more considerations that are described in their reference topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

[Org Removal Considerations](https://help.salesforce.com/s/articleView?id=xcloud.quip_disallow_org_considerations.htm&release=264.0.0&type=5 "Before you remove Salesforce orgs from your Quip allowlist, keep in mind these considerations. You can add a removed org to your allowlist again later.")

## Live Apps

Allowlists in Quip manage access only to first-party Salesforce live apps like the Salesforce List, Salesforce Record, and Einstein Analytics live apps. Allowlists don’t manage access to third-party live apps that integrate with Salesforce.

## Salesforce Data in Quip

Salesforce data downloaded from Quip isn’t deleted after the org is removed from the allowlist.

## User-Connected Orgs

Salesforce orgs connected by users appear in the Salesforce org allowlist and remain even if the users are no longer connected.

- **[Org Removal Considerations](https://help.salesforce.com/s/articleView?id=xcloud.quip_disallow_org_considerations.htm&release=264.0.0&type=5)**  
    Before you remove Salesforce orgs from your Quip allowlist, keep in mind these considerations. You can add a removed org to your allowlist again later.