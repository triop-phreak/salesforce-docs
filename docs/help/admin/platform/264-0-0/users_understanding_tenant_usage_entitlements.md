---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 147439d7d2481d11d396f4a43979e892adb033393432df98d600d1487f21ca94
title: Usage-Based Entitlements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_understanding_tenant_usage_entitlements.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_understanding_tenant_usage_entitlements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f980fc96577cf3c9091df2b234eabcf791c0b109103c36e8f488ce1a31ad805
description: A usage-based entitlement is a limited resource that your organization can use on a periodic basis. For example, the allowed number of monthly logins to a Partner Community is a usage-based entitlement.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Usage-Based Entitlements

A usage-based entitlement is a limited resource that your organization can use on a periodic basis. For example, the allowed number of monthly logins to a Partner Community is a usage-based entitlement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Professional with API Access</strong> Editions</td></tr></tbody></table>

Some entitlements are persistent. These entitlements give your Salesforce org a set number of the resource, and the amount allowed doesn’t change unless your contract changes. For example, if your company purchases monthly subscriptions for 50 members to access a Partner Community, you can assign up to 50 individuals the ability to log into the community as many times as they want.

Other entitlements are not persistent; these entitlements work like credit. Your org can use up to the amount allowed of that entitlement over the time indicated by the resource’s frequency. If the entitlement has a frequency of Once, your org must purchase more of the resource to replenish the allowance. If the entitlement has a frequency of Monthly, then your contract (not the calendar month) determines the start and end of the month.

For example, Company A purchases 50 monthly logins for a Partner Community, and on January 15 that org has a pool of 50 logins. Each time someone logs in, one login is used. On February 15, no matter how many were used in the previous month, the pool is refreshed and 50 logins are available through March 14.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If your org has multiple contracts with the same Resource and the Resource ID is (tenant), you still only see one row for that entitlement, but the data in that row reflects your combined contracts. In this case, Start Date reflects the earliest start date among those contracts, and End Date reflects the latest end date among those contracts.Like feature licenses, usage-based entitlements don’t limit what you can do in Salesforce; they add to your functionality. If your usage exceeds the allowance, Salesforce will contact you to discuss additions to your contract.

- **[View Your Salesforce Org’s Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_usagebased_entitlements_viewing.htm&release=264.0.0&type=5)**  
    Look at your company’s usage-based entitlements to know which resources your org is entitled to.
- **[Usage-Based Entitlement Fields](https://help.salesforce.com/s/articleView?id=platform.users_usagebased_entitlements_fields.htm&release=264.0.0&type=5)**  
    The Usage-Based Entitlements related list displays these fields. The fields aren’t editable, and they’re only visible if your Salesforce org is entitled to a resource.