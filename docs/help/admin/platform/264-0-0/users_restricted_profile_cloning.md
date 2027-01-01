---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 890989805384c272ddf3c307e0609fd74831aac38311f7a4fd62abd43f370947
title: Restrict Permissions Cloning in Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_restricted_profile_cloning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_restricted_profile_cloning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0ffdcbca6b8c0113f27b16ed701128ddf9163704e5bab422e1b57b7175df851
description: Use the Restricted Profile Cloning option to ensure that only permissions accessible to your org are enabled when you clone profiles. If you don't enable this setting, all permissions currently enabled in the source profile are also enabled for the cloned profile, even if your org can't currently access them.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restrict Permissions Cloning in Profiles

Use the Restricted Profile Cloning option to ensure that only permissions accessible to your org are enabled when you clone profiles. If you don't enable this setting, all permissions currently enabled in the source profile are also enabled for the cloned profile, even if your org can't currently access them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47567e107">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47567e107 ">To enable restricted profile cloning option:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47567e107 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter User in the Quick Find box, then select **User Management Settings**.
2. Enable **Restricted Profile Cloning**.

When you clone profiles, only permissions currently allowed in your org are enabled for the cloned profiles.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

Let’s say that you previously enabled Quotes in your org, so the Standard User profile has access to the feature. If you disable Quotes, then object permissions related to the feature, such as Quote, Products and Price Books, are no longer accessible from the Standard User profile. If you clone the Standard User profile and enable Quotes again, both the Standard User profile and the cloned profile have the relevant object permissions enabled.

You might intend to enable Quotes for both the Standard User profile and the cloned profile. But cloned profiles typically have different purposes than the profiles they are cloned from. To ensure that only the intended profiles receive permissions for specific functionality, enable **Restricted Profile Cloning**.

#### See Also

- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&release=264.0.0&type=5 "Create custom profiles using the API, or clone existing profiles and customize them to fit your business’s needs.")