---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cded543fb2dddbb8bdbae7975042682693a9953e5f545e2b46817350db0e742
title: Administrator Accounts in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_administrator_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_administrator_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6ecff05d59e05a22abfb70e3f345e150481d331488d8e6a833b4d528927493d
description: Salesforce Government Cloud Plus administrator accounts are the highest-privilege accounts in your org, with sweeping control over user access, security settings, and compliance configurations. Understanding how these accounts work—and the government-specific requirements that govern them—is foundational to maintaining a secure, FedRAMP-compliant Salesforce implementation.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Administrator Accounts in Government Cloud

Salesforce Government Cloud Plus administrator accounts are the highest-privilege accounts in your org, with sweeping control over user access, security settings, and compliance configurations. Understanding how these accounts work—and the government-specific requirements that govern them—is foundational to maintaining a secure, FedRAMP-compliant Salesforce implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small version"><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Version</td><td class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Updated</td><td class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

In Salesforce, the administrator is the top-level user responsible for managing all aspects of a Salesforce Organization (Org). Administrators control user access, security settings, custom objects, workflows, and compliance configurations. Every Salesforce org must have at least one administrator. In a security and compliance context, the administrator role carries significant responsibility: misconfigured or over-privileged accounts can expose an agency to unauthorized data access or compliance risk.

Administrators have special configuration and security permissions:

- Create, edit, and deactivate users; reset passwords; grant and manage user permissions; create custom fields.
- Establish and manage critical security settings such as Multi-Factor Authentication, Password Policies, Session Settings, Data Sharing, and Certificate/Key Management.
- Create custom Salesforce objects, workflows, validation rules, and reports.

Governing the full account lifecycle—who has administrative access, what they are permitted to do, and how accounts are retired when users depart—is the core discipline covered by this article set. Agencies should apply four operating principles across the lifecycle:

- **Usage Conditions**: Administrator accounts should be used strictly for administrative tasks. Non-administrative accounts should be used for day-to-day work that does not require elevated privileges.
- **Least Privilege**: Assign the minimum administrative permissions necessary to accomplish assigned tasks in accordance with mission and business need.
- **Segregation of Duties**: Use profiles, roles, groups, and object-level permissions to ensure no single administrator holds unlimited authority over all system functions.
- **Periodic Review**: Validate the necessity of permissions assigned to administrative users on a regular basis. Regularly review Login History and Audit Trail entries for unexpected or suspicious activity

Agencies should also designate a **backup administrator** to prevent single points of failure and protect against operational lock-out if the primary administrator is unavailable.

- **[Manage Administrator Accounts in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_manage_administrator_accounts.htm&release=264.0.0&type=5)**  
    Configure, operate, delegate, and decommission administrator accounts in your Salesforce Government Cloud Plus org following FedRAMP-aligned best practices. These procedures cover the full account lifecycle—from adjusting privileges and setting up delegate admins to deactivating departed users and freezing accounts when immediate deactivation is not possible.