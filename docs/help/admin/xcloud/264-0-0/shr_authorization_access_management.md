---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6ae1f6238b233df49356fa778c4ba022f15897135154d05af08701adacd58a8
title: Review Authorization and Access Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_authorization_access_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_authorization_access_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64dabb2f5e70866e9577846a8ab8b0291ba10d0ca3f61c626c22b90cb221b67a
description: Learn about authorization and access management.
products:
  - Security
release: "264"
---
# Review Authorization and Access Management

Learn about authorization and access management.

- **[Restrict User Email Domains Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_restrict_user_email_domains.htm&release=264.0.0&type=5)**  
    Define an allowlist to restrict the email domains allowed in a user’s Email field, to make sure the domains used are trusted.
- **[User Sharing and Visibility Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_user_sharing_and_visibility.htm&release=264.0.0&type=5)**  
    To enforce the principle of least privilege, set the User object’s Organization-Wide Sharing Defaults to "Private" and turn on the "Require Permission to View Record Names in Lookup Fields" setting.
- **[Control Who Sees What](https://help.salesforce.com/s/articleView?id=xcloud.shr_control_who_sees_what.htm&release=264.0.0&type=5)**  
    Salesforce uses a layered security model where Object and Field Permissions define the baseline for data access (CRUD), while Administrative, User, and Custom Permissions grant specific functional capabilities and system-level authority.
- **[User Access Policies Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_user_access_policies.htm&release=264.0.0&type=5)**  
    Salesforce User Access Policy is a security and administrative control that allows for the automated or manual management of user permissions and licenses based on predefined criteria.
- **[Permission Sets Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_permission_sets.htm&release=264.0.0&type=5)**  
    To enforce the principle of least privilege and simplify user management, Salesforce administrators should assign users the "Minimum Access" profile as a baseline.
- **[Permission Set Groups Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_permission_set_groups.htm&release=264.0.0&type=5)**  
    Manage Permission Set Group to make sure that user access is granted based on specific job functions (personas) and adheres to the principle of least privilege, minimizing "permission sprawl."
- **[Controlling Access Using the Role Hierarchy Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_controlling_access_using_the_role_hierarchy.htm&release=264.0.0&type=5)**  
    In the role hierarchy, users have access to records owned by or shared with users in roles below them. Roles within the hierarchy affect access to components, such as records and reports.
- **[Compliant Data Sharing Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_compliant_data_sharing.htm&release=264.0.0&type=5)**  
    This control enforces the immediate removal of user participant records within the Compliant Data Sharing (CDS) framework whenever a user is deactivated or transitions to a role no longer requiring access.