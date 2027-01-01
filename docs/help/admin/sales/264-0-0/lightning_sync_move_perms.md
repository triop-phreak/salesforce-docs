---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dd8362d6dac5a9c5fcc4ec392f9e32e9a6af2053bf4106f6165b329439d7274
title: Understand and Plan for Einstein Activity Capture User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7deae4e4f21f3f90cad84ae1b25a000421dd6a96a5bce805c944bd852a10bf7
description: To complete your migration to Einstein Activity Capture, your users must be assigned an Einstein Activity Capture user permission. Until you do, your users’ contacts and events continue syncing with Lightning Sync, and users don’t get access to Einstein Activity Capture features. See which licenses include the user permission, and what users get with the different types.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Understand and Plan for Einstein Activity Capture User Permissions

To complete your migration to Einstein Activity Capture, your users must be assigned an Einstein Activity Capture user permission. Until you do, your users’ contacts and events continue syncing with Lightning Sync, and users don’t get access to Einstein Activity Capture features. See which licenses include the user permission, and what users get with the different types.

Einstein Activity Capture users are required to be assigned one of these user permissions:

- Use Einstein Activity Capture Standard
- Use Einstein Activity Capture

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Depending on the Salesforce licenses that your users have today, some users have the user permission already. For others, you must assign it manually. In some cases, additional licenses must be purchased. These considerations could impact when your users get access to Einstein Activity Capture features and sync. See [Considerations for Migrating to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_consider.htm&type=5&language=en_US).

This table shows which licenses include an Einstein Activity Capture user permission.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28754e61">User permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28754e64">Which licenses have it</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d28754e61 ">Use Standard Einstein Activity</td>

          <td data-label="Which licenses have it" class="slds-cell-wrap" style="vertical-align:top;" headers="d28754e64 ">Included with the purchase of Sales on the standard Salesforce license. This
            gives users access to Einstein Activity Capture Standard features. See <a href="https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&amp;type=5&amp;language=en_US" target="_blank">What is Einstein Activity Capture
              Standard</a></td>

        </tr>
        <tr class="">
          <td data-label="User permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d28754e61 ">Use Einstein Activity Capture</td>

          <td data-label="Which licenses have it" class="slds-cell-wrap" style="vertical-align:top;" headers="d28754e64 ">
            <p>Included with Performance and Unlimited editions and these add-on licenses:</p>
            <ul>
              <li>Inbox</li>
              <li>Sales Engagement</li>
              <li>Sales Cloud Einstein</li>
              <li>Revenue Intelligence</li>
            </ul>
            <p style="margin-bottom:0;">Users with Performance and Unlimited editions or add-on licenses get additional
              features. See <a href="https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&amp;type=5&amp;language=en_US" target="_blank">What is Einstein Activity Capture
                Standard</a>?</p>
          </td>

        </tr>
      </tbody>
    </table>

## Resources for Exploring Your Users’ Licenses and Permission Assignments

- To see a list of all the licenses in your org (assigned and available) see [View Your Organization’s User Licenses](https://help.salesforce.com/articleView?id=platform.users_license_types_view.htm&type=5&language=en_US).
- To see a list of which users are assigned to a certain user permission, view your permission sets from Setup. Then open the permission set you’re interested in, and click **Manage Assignments.**.
- If you assigned your Lightning Sync users to configurations by profile instead of individually, you also must explore who is assigned to each user profile. See [View a Profile’s Assigned Users](https://help.salesforce.com/s/articleView?id=users_profiles_assigned_users.htm&type=5&language=en_US).
- To see the licenses and perms assigned user-by-user, view the user’s profile. From Setup, in the Quick Find box, enter Users, and then select **Users**. Click a users’ profile to view it. To see what license a user has, check out the User License field. To see what user permissions they’re assigned to, see the Permission Set Assignments related list. To see what add-on licenses they’re assigned to, check out the Permission Set License Assignments related list.

#### See Also

- [Benefits of Migrating to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_why.htm&release=264.0.0&type=5 "Einstein Activity Capture is the long-term solution for syncing data between your Microsoft or Google account and Salesforce. In addition to contact and event syncing, Einstein Activity Capture offers email sync, more control over your data, and access to AI and agent powered features. Migrate now before Lightning Sync retires on January 28, 2028.")
- [Working with Lightning Sync Migration Tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_how_work.htm&release=264.0.0&type=5 "The migration tool makes the move from Lightning Sync to Einstein Activity Capture easy for you and smooth for your sales teams. See what’s moved automatically, and what benefits your users can expect.")
- [Can My Company Make the Move Using the Lightning Sync Migration Tool?](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_which_customers.htm&release=264.0.0&type=5 "Before you start the migration process, make sure that your company meets the requirements for using the migration tool. We also recommend that you familiarize yourself with the migration considerations, so that there are no surprises during your migration.")
- [Start Your Migration to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_kick_off.htm&release=264.0.0&type=5 "Find the Lightning Sync migration tool in Salesforce, and start the migration process. Don’t worry, before we start moving your stuff, the tool summarizes the major steps and runs a readiness check. Then you decide when you’re ready to start the move.")
- [Get Acquainted with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_tell.htm&release=264.0.0&type=5 "Now that you’re set up for Einstein Activity Capture, you and your users can get acquainted with the product. See how it works and how you can troubleshoot issues. If you added Einstein Activity Capture features or settings to your users’ migrated sync configurations, introduce those changes to users and some other settings that are new to them. You can also remind users how to manage which contacts and events sync.")