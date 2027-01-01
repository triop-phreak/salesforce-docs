---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d6dcd2c450bca3e3a7b309e692a8127c6545702f7117e610581a8e00496bc0d
title: Hierarchical Settings in the Admin Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_console_hierarchical_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 082e21857edbca977319034aab541daae311aeba9adab8da22f4df3dffbb8d9b
description: Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.
products:
  - Life Sciences
release: "264"
---
# Hierarchical Settings in the Admin Console

Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## How Precedence Works

When a configuration supports the hierarchical framework, you can set it at two levels:

- **Org default**: Applies to all users unless a profile-level configuration overrides it.
- **User profile**: Applies to users assigned to that profile and takes precedence over the org default configuration.

If a profile-level configuration exists, the Life Sciences Cloud mobile app uses it instead of the org default configuration for users in that profile.

## Considerations

These considerations apply to all Admin Console configurations that use the hierarchical framework,.

- Hierarchical configurations support only creating and updating (upsert). After you set a configuration at a level, you can change its values, but you can't delete the configuration from the UI.
- Because a profile-level configuration takes precedence over the org default, you can't remove a profile-level configuration to make users fall back to the org default value from the UI. Instead, update the profile-level configuration to match the intended values.