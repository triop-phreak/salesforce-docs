---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6daf7b131c7926afd34ad086d8756bdb0ddaf0b4572c2d5c9d8a4752730e1475
title: Troubleshooting User Access Issues and Insufficient Privileges Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/admin_insufficient_privileges_flowchart.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_flowchart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a7e341030a1ac2561904099537c168d546539c88b6c3c60ca8171b32f04132e
description: Review this guidance if you or one of your users is experiencing insufficient or unexpected access for an object, record, field, or feature in Salesforce.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshooting User Access Issues and Insufficient Privileges Errors

Review this guidance if you or one of your users is experiencing insufficient or unexpected access for an object, record, field, or feature in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available user and data management options vary according to which Salesforce edition you have.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Setup with Agentforce can help you troubleshoot user access issues more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

Depending on whether you’re a Salesforce admin for your company or an employee, use these steps to determine where to begin the troubleshooting process.

## Steps for Salesforce Admins

![Troubleshooting flowchart for admin users, depicting same steps as in topic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/troubleshoot_flowchart_admin.png)

If you’re a Salesforce admin, gather information on the issue, then review our further troubleshooting guidance.

1. Gather information.
    1. What objects, records, fields, and features are involved in the issue?
    2. For the user with the access issue, what are the user’s profile, permission sets, and role?
    3. If it’s a record access issue, what is the record owner’s role?
2. Use these walkthroughs depending on the user’s issue.
    1. [Object and record access issues](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_map.htm&release=264.0.0&type=5 "Your users can experience access issues or insufficient privileges errors if object permissions or record-access features aren’t configured correctly."): For example, the user is unable to access specific records or all records for an object. Or, the user gained access to records or objects, but this access wasn’t intended.
    2. [Field access issues](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_field.htm&release=264.0.0&type=5 "Your users can experience access issues or insufficient privileges errors if field permissions or other features that control fields aren’t configured correctly."): For example, the user can’t view or edit specific fields in a record. Or, you can’t determine why a user has access to a field that they don’t need.
    3. [Feature access issues](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_object.htm&release=264.0.0&type=5 "If your users have issues completing a task or accessing a feature, review their assigned permissions."): For example, a user is unable to complete all tasks related to a feature, such as creating reports, managing release updates, or managing content.
    4. [External user access issues](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_external_users.htm&release=264.0.0&type=5 "Review this guidance if your external Experience Cloud site users are experiencing insufficient or unexpected access. The data access management features available depend on the type of external user."): For example, a customer or partner user can't access the correct records in your Experience Cloud site.

## Steps for Employees or End Users

![Troubleshooting flowchart for end users, depicting same steps as in topic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/troubleshoot_flowchart_user.png)

If you’re an employee or end user, determine whether you’re having issues accessing an object, record, field, or whole feature.

1. If it’s a record or object access issue, check if you have access to other records of the same object. For example, you can’t access a case record, so you verify whether you can access other cases.
    1. If you can access other records of the same object, contact the record owner to request access. If you can’t identify the owner, contact your Salesforce admin.
    2. If you’re unable to access any records of the same object, contact your Salesforce admin.
2. If it’s a field or feature access issue, contact your Salesforce admin.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important How you contact your admin depends on your company’s internal business policies and practices.

- **[Troubleshoot Object and Record Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_map.htm&release=264.0.0&type=5)**  
    Your users can experience access issues or insufficient privileges errors if object permissions or record-access features aren’t configured correctly.
- **[Troubleshoot Field Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_field.htm&release=264.0.0&type=5)**  
    Your users can experience access issues or insufficient privileges errors if field permissions or other features that control fields aren’t configured correctly.
- **[Troubleshoot Feature Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_object.htm&release=264.0.0&type=5)**  
    If your users have issues completing a task or accessing a feature, review their assigned permissions.
- **[Troubleshoot Access Issues for External Users](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_external_users.htm&release=264.0.0&type=5)**  
    Review this guidance if your external Experience Cloud site users are experiencing insufficient or unexpected access. The data access management features available depend on the type of external user.
- **[Additional Considerations for Troubleshooting Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_considerations.htm&release=264.0.0&type=5)**  
    Review these object-specific considerations and additional features that can affect what your users can see or access.
- **[Example Queries for Troubleshooting Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_queries.htm&release=264.0.0&type=5)**  
    Review these sample queries on returning information about users’ permissions or access.
- **[Who Has Access to Account Records?](https://help.salesforce.com/s/articleView?id=platform.faq_record_access.htm&release=264.0.0&type=5)**  
    Different sharing mechanisms can grant a user access to an account.
- **[Viewing Which Users Have Access to Your Records in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.viewing_which_users_have_access_lex.htm&release=264.0.0&type=5)**  
    When viewing a record, you can view a list of users who have been granted access to the record through sharing. The list includes their access level and an explanation and shows every user who has access that’s greater than the org-wide default settings.
- **[View Which Users Have Access to Your Records in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.viewing_which_users_have_access.htm&release=264.0.0&type=5)**  
    Identify users who have been granted access through sharing. The list includes their access level and an explanation and shows every user who has access that’s greater than the org-wide default settings.