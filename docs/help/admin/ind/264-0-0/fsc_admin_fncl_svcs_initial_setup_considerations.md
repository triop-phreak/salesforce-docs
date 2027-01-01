---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a662fb9da78fcd8d162ccda5e620548503c3124cf90ad4be462e1faf6bbd1657
title: Considerations for Financial Services Initial Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fncl_svcs_initial_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fncl_svcs_initial_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 589e76498e149dff5cceed378455a06adc3314adaeda81997f179665afe13032
description: Review these considerations before you turn on Financial Services Initial Setup.
products:
  - Financial Services
release: "264"
---
# Considerations for Financial Services Initial Setup

Review these considerations before you turn on Financial Services Initial Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

## General

- Turning on Financial Services Initial Setup enables the platform services that Financial Services Cloud requires, such as Contacts to Multiple Accounts, Context Services, Business Rules Engine, Omnistudio, and Document Generation. It also assigns the admin permission sets needed to configure Financial Services Cloud features.
- Turn on Financial Services Initial Setup only once per org. The steps run in a set order that you can't change.

## Permissions

The automated setup assigns admin permission sets to you, the running user. It doesn't create profiles, permission sets, or permission set groups for your end users. After you turn on Financial Services Initial Setup, complete the manual steps to create and assign access for your lending, service, and advisory teams.

## Limitations

- Financial Services Initial Setup doesn't roll back or undo automated steps. To reverse a change, use the relevant page in Setup directly.
- The page tracks completion but doesn't validate that your configuration is correct. For example, it doesn't verify that your profiles have the right permissions.
- Financial Services Initial Setup isn't available in the Salesforce mobile app.
- The Financial Services Initial Setup page is advisory. You can activate Financial Services Cloud features without completing the Financial Services Initial Setup first, but we recommend completing the initial setup.