---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 570d7c0fd4b2511a4277353f2d9ded4061aa02f4eb27c8cb387442757834b1a0
title: Manage Users and Data Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_manage_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_manage_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e93c37b98e876eaca921e0309546c2f91eacb73e1e03eb6cca46422d6a3b5bf0
description: One of the most important administrative tasks is setting up and keeping your users up to date with the permissions and access that they require to perform their everyday tasks. Salesforce provides a variety of features and tools so that you can customize your data access setup for internal and external users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Users and Data Access

One of the most important administrative tasks is setting up and keeping your users up to date with the permissions and access that they require to perform their everyday tasks. Salesforce provides a variety of features and tools so that you can customize your data access setup for internal and external users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available user and data management options vary according to which Salesforce edition you have.</td></tr></tbody></table>

- **[Manage Users](https://help.salesforce.com/s/articleView?id=platform.users_mgmt_overview.htm&release=264.0.0&type=5)**  
    In Salesforce, each user is uniquely identified with a username, password, and profile. You can have internal users, such as employees, who log in to Salesforce. You can also have external users who log in to Experience Cloud sites and guest users who don’t have login credentials.
- **[Control Who Sees What](https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&release=264.0.0&type=5)**  
    Salesforce data sharing lets you expose specific data sets to individuals and groups of users. Permission sets, permission set groups, and profiles provide object-level and field-level security by controlling access. Record-level sharing settings, user roles, and sharing rules control the individual records that users can view and edit.
- **[Set Up Your Users’ Object, User, and Field Permissions](https://help.salesforce.com/s/articleView?id=platform.security_data_access_mgmt.htm&release=264.0.0&type=5)**  
    Salesforce provides a flexible, layered data sharing design so admins can control user access to data. Use profiles to configure default settings and layouts, then use permission sets and permission set groups to grant object, user, and field permissions. Salesforce also provides tools to automate, migrate, or report on your users’ permission assignments.
- **[Set Up Record Access for Your Users](https://help.salesforce.com/s/articleView?id=platform.users_manage_sharing.htm&release=264.0.0&type=5)**  
    As part of your data management setup, configure the access that your users have to records that they don’t own through organization-wide defaults, the role hierarchy, sharing rules, manual sharing, and other features. Sharing settings respect the object permissions that you configure for your users using permission sets.
- **[Additional Features that Control Data Access](https://help.salesforce.com/s/articleView?id=platform.security_features_access.htm&release=264.0.0&type=5)**  
    Salesforce offers many optional features that allow you additional control over what data your users can access. As you decide which features to configure for your Salesforce org’s data access strategy, review these features and their applications.
- **[Who Can See What in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=platform.networks_visibility.htm&release=264.0.0&type=5)**  
    Experience Cloud sites contain different user types who require varying levels of access. What users can see in a site depends on their user type and which tabs the administrator selects when creating the site. This topic offers a set of tables that describes what users with different access levels can see and do with different site features.
- **[Securely Share Your Experience Cloud Sites with Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_secure_community.htm&release=264.0.0&type=5)**  
    Experience Cloud sites help you connect with customers and partners. When building your site, you can use various settings and permissions to protect your data and your customers’ data, and publicly share the site with guest users. Keeping your data secure is a joint effort between you and Salesforce.
- **[Troubleshooting User Access Issues and Insufficient Privileges Errors](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_flowchart.htm&release=264.0.0&type=5)**  
    Review this guidance if you or one of your users is experiencing insufficient or unexpected access for an object, record, field, or feature in Salesforce.