---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccaacba216928ac88fdbac112ecbff06a670835b504410d3be42751edf428182
title: Profile and Page Layout Best Practices for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_security_best_practices_profiles_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_security_best_practices_profiles_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf4aa64bad6d84713ceece240f5968a9584aee264c183cd4e503d232e42144f0
description: Life Sciences Cloud provides standard security profiles such as the Salesforce admin and the Standard User profiles as a template to customize security profiles for your organization.
products:
  - Life Sciences
release: "264"
---
# Profile and Page Layout Best Practices for Life Sciences

Life Sciences Cloud provides standard security profiles such as the Salesforce admin and the Standard User profiles as a template to customize security profiles for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here are the recommended security best practices for profiles and page layouts.

- Use Field Level Security rather than page layouts to hide fields from users. Field-level security is a safer method for restricting accessibility to data due to compliance regulations. This also helps minimize the number of page layouts. Page layouts prevent a user from seeing fields but does not prevent them from seeing fields in Salesforce reports. Only field level security completely prevents access to fields.
- Always use the least possible number of profiles. Minimizing the number of profiles reduces the number of security profile field level security settings you must update when you add a new field to an object. Rename unused profiles to include ‘dep\_’ to move them out of your way.
- Always use the least possible number of page layouts. This decreases the likelihood of inconsistencies for different record types. Consider using Dynamic forms instead for ease of maintenance.
- If you consider adding Security Exclusion to bypass enforcement of user access permissions in triggers, you must evaluate this decision very carefully before implementation. While the Salesforce Platform allows you to bypass user permissions, Salesforce doesn't recommend it because CRM is a point in time system, and audits of the system can sometimes lead to inaccurate assessments.
- Use only letters, digits, spaces, hyphens, and underscores in profile names. Profile names that contain special characters, such as `& / \ : * ? " < > | # % @ ! ( )` or non-ASCII glyphs, aren't supported by the metadata service and can cause metadata cache generation to fail or the mobile bundle not to download. For the failure behavior and workarounds, see [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US). To create profiles by cloning standard profiles, see [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5 "Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.").