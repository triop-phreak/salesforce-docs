---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15ba12b7d122bb5cfb8bf0d16a9e23cbbffb76f9b5c3e43dcd03f2c0a03c5fd9
title: Sharing Records with Manager Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_managers_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_managers_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab7bd5dd4babaa22c939750ceded24a26b79ebb0fa2a9ce590dff40c5e34f529
description: Share records up or down the management chain using sharing rules or manual sharing.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Sharing Records with Manager Groups

Share records up or down the management chain using sharing rules or manual sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The role hierarchy controls the level of visibility that users have into your organization’s data. You can use manager groups to share records with your management chain, instead of all managers in the same role based on the role hierarchy. Manager groups can be used wherever other groups are used, such as in a manual share or sharing rule. But they can’t be added to other groups and don’t include site or portal users. Manager groups can contain Standard and Chatter Only users only.

![Manager Groups for All Users](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/sharing_manager_hierarchy.png)

Every user has two manager groups—Managers Group (1) and Manager Subordinates Group (2)— where Managers Group includes a user’s direct and indirect managers, and Manager Subordinates Group includes a user and the user’s direct and indirect reports. On a sharing rule Setup page, these groups are available on the Share with dropdown list.

To find out who a user’s manager is, from Setup, in the Quick Find box, enter Users, then select **Users**. Click a user’s name. The Manager field on the user detail page displays the user’s manager.

To enable users to share records with the manager groups, follow these steps.

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. On the Sharing Settings page, click **Edit.**
3. In Other Settings, select Manager Groups and then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note You can’t disable manager groups if your organization uses WDC or has any sharing rules that use manager groups.

With manager groups, you can share records to these groups via manual sharing, sharing rules, and Apex managed sharing. Apex sharing reasons isn’t supported. For Apex managed sharing, include the row cause ID, record ID, and the manager group ID. For more information, see the [Lightning Platform Apex Code Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

Inactive users remain in the groups of which they’re members, but all relevant sharing rules and manual sharing are retained in the groups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If your organization has User Sharing enabled, you can’t see the users whom you don’t have access to. Additionally, a querying user who doesn’t have access to another user can’t query that user’s groups.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example For example, you have a custom object for performance reviews whose organization-wide default is set to Private. After deselecting the Grant Access Using Hierarchies checkbox, only the employee who owns the review record can view and edit it. To share the reviews up the management chain, administrators can create a sharing rule that shares to a user’s Managers Group. Alternatively, the employee can share the review record with the user’s Managers Group by using manual sharing.

#### See Also

- [Sharing and Record Access Features](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&release=264.0.0&type=5 "In Salesforce, you can control access to data at many different levels. Set up the access that users have to records they don't own using the various sharing and record access features, all of which achieve a different use case.")
- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&release=264.0.0&type=5 "Use sharing rules to extend sharing access to users in public groups, roles, or territories. Sharing rules give particular users greater access by making automatic exceptions to your org-wide sharing settings.")
- [Sharing Rule Categories](https://help.salesforce.com/s/articleView?id=platform.security_sharing_data_set_categories.htm&release=264.0.0&type=5 "When you define a sharing rule, you can choose from the following categories in the owned by members of and Share with dropdown lists. Depending on the type of sharing rule and the features enabled for your organization, some categories may not appear.")