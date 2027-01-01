---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f7a5a6631d2da0f19a5a47cf5058ffb3bb3b6b717e5567a9d6219e7bd9d6286
title: Environment & Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_environment_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_environment_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 062fae5037c7794f8f58564b3337b5be0127613add2951ac70772f111ba22062
description: This section covers the limitations related to core setup and environment configuration.
products:
  - Revenue Cloud
release: "264"
---
# Environment & Setup

This section covers the limitations related to core setup and environment configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

## Sandbox Permission Discrepancy  

For sandbox users to have the same feature access and licenses as production users, ensure that the **Match Production License** tool is run in the sandbox environment, especially after a release. Otherwise, sandbox user permissions won’t be automatically upgraded, and users will lack access to features that are available in the production instance.