---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b898b2fab0a57698d5dc81ac7a2817ca39235cd65c3fa943bf9728046d099997
title: Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f5797dc58f1340e9f7d7a9fcd2d8fa2d09a591b0b60f2f545404d03786839b1
description: See where field permissions are enabled by using the Field Access Summary. In the enhanced profile user interface, Salesforce shows required changes to keep dependent permissions in alignment. Create transaction security policies to monitor or block critical permission updates in profiles. Review the release update that enables profile filtering by default.
products:
  - Cross Cloud
release: "262"
---
# Permissions

See where field permissions are enabled by using the Field Access Summary. In the enhanced profile user interface, Salesforce shows required changes to keep dependent permissions in alignment. Create transaction security policies to monitor or block critical permission updates in profiles. Review the release update that enables profile filtering by default.

- **[Review Field Access Across Profiles, Permission Sets, and Permission Set Groups](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_field_access.htm&release=262.0.0&type=5)**  
    Save time by reviewing field-level security for a specific field in all profiles, permission sets, and permission set groups. Instead of going to individual Setup pages, you can view this information in one place in the Field Access Summary in Object Manager.
- **[Track Permission Dependencies More Easily](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_dependencies_modal.htm&release=262.0.0&type=5)**  
    When you update permissions or apps in the enhanced profile user interface, you see any additional changes required to keep dependent permissions in alignment after previous updates. Previously, these changes occurred in the background, but were visible only in the Setup Audit Trail.
- **[See Permission Changes Affecting Guest and Agent Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_guest_agent_warning.htm&release=262.0.0&type=5)**  
    To better protect your data, we now show a banner when you edit permissions for a permission set, permission set group, or profile that’s assigned to or created for an unauthenticated guest user or agent user. This notification helps you verify that the permissions and access settings included in these features are appropriate for the sensitivity of your data.
- **[Enable Profile Filtering (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_profile_filtering_ru.htm&release=262.0.0&type=5)**  
    To improve the security of your Salesforce org, the Profile Filtering setting is enabled by default. Profile filtering prevents users from viewing profile names other than their own unless they’re assigned the View All Profiles permission. If a user’s role requires them to see all profile names, assign them the View All Profiles permission before this release update is enforced. This update is available starting in Summer ’26.
- **[Monitor Administrative Changes to Profiles with Transaction Security Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_transaction_security_policies.htm&release=262.0.0&type=5)**  
    Generate tracking events when Salesforce admins modify or create user profiles that include critical permissions. Block unauthorized changes to critical profile permissions. Use Transaction Security Policies to monitor, alert on, and block permission updates in real time. These policies help you monitor elevated security privileges and maintain a robust auditing framework. You can also track the specific removal of the TransactionSecurity Exempt permission from profiles.