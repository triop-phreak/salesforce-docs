---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526c31a7117fefdc29153dc8245431246103121b856f09f6b8ed11c04def4c1f
title: Prerequisites for B2B Marketing Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_setup_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_setup_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03d075c63d3e48e2df8eebf7c74318886e0a50e42a7f7b302b4e676477052ec4
description: The setup process for B2B Marketing Analytics varies based on when the feature was purchased or previously set up. Your permission set license affects how you enable B2B Marketing Analytics. To get the newest tools and data after the initial setup, users must update their apps periodically.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prerequisites for B2B Marketing Analytics

The setup process for B2B Marketing Analytics varies based on when the feature was purchased or previously set up. Your permission set license affects how you enable B2B Marketing Analytics. To get the newest tools and data after the initial setup, users must update their apps periodically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an extra cost in legacy Account Engagement <strong>Pro</strong> and <strong>Ultimate</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75392e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75392e86 ">To enable CRM Analytics platform:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75392e86 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75392e86 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75392e86 ">Manage Profiles AND Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note

To find out which license you’re using, head over to Salesforce Setup. Open Company Information, and look for the Permission Set License field. To find your connector version, open Account Engagement Settings. Under Account Information, find the Salesforce Connector Version field.This information can help you determine which permissions your B2B Marketing Analytics users need.

User Permissions—If you have the B2B Marketing Analytics permission set license, the permissions you need are already available in your org. If you have the Analytics Embedded App permission set license, you must create custom permission sets. To give managers and users access to apps, make two permission sets and name them Manage CRM Analytics Templated Apps and Use CRM Analytics Templated Apps.

- Base each permission set on the Analytics Embedded Apps permission set license.
- For the Manage permission set, allow all the available permissions and add the Create B2B Marketing Analytics Apps and Manage CRM Analytics Templated Apps user permissions. Then, assign the Manage permission set to the integration user (or connector user) and other power users.
- For the Use permission set, allow the permissions that you want a typical user to have. Add the Create B2B Marketing Analytics Apps and Use CRM Analytics Templated Apps user permissions. Then, assign the Use permission set to users who need access to B2B Marketing Analytics dashboards and apps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Make sure that your connector user (either Connector User or Integration User) retains the necessary permissions at all times. If you unassign the connector user’s permissions, B2B Marketing Analytics apps stop updating. Additional licenses are available with CRM Analytics Platform licenses, if more users need access.

App Updates—If it’s your first time setting up B2B Marketing Analytics, follow the setup steps and then tell users they can create their own apps in Analytics Studio. If your org already contains B2B Marketing Analytics apps, make sure you’re using the latest version. For information about legacy B2B Marketing Analytics, check out [Migration for Legacy Users](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_migrate_legacy.htm&release=264.0.0&type=5 "Datasets in legacy B2B Marketing Analytics apps are longer updated. Legacy apps include any custom apps that you made without selecting the B2B Marketing Analytics app template during setup. To get access to the most recent features and data, upgrade to templated apps."). When changes are made to the B2B Marketing Analytics product, users must update each of their apps. A notification appears in the toolbar. [Upgrade a B2B Marketing Analytics Template](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_upgrade_template.htm&release=264.0.0&type=5 "Each time Salesforce releases new datasets and improvements to the B2B Marketing Analytics template, each user must update their B2B Marketing Analytics app. When an upgrade is available, a link to upgrade appears in the app header.")

Multi-Touch Attribution Dashboard—If you want to use the optional Multi-Touch Attribution dashboard, set up Customizable Campaign Influence first.

- **[Set Up B2B Marketing Analytics](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_setup_assistant.htm&release=264.0.0&type=5)**  
    Review the prerequisites and permissions details for B2B Marketing Analytics, and then enable the feature in the Marketing Setup app.
- **[Permissions for B2B Marketing Analytics](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_assign_permissions.htm&release=264.0.0&type=5)**  
    Create and assign permission sets for the connector user and B2B Marketing Analytics users. The app version that you use determines which permission names are available.

#### See Also

- [Understand What Happens When You Enable Data Sync and Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_understand_enable_replication.htm&language=en_US)
- [Permissions for the Analytics Embedded App License](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_perms_aea.htm&release=264.0.0&type=5 "The app version that you use determines which permissions are available. After you determine which Salesforce permission set license you have, assign the other permission sets and system permissions to different types of users.")