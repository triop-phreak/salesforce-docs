---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b61e03b466145d24023487a367a521afb490d63fb06fac7edbbb6980a2ea7f7
title: Review and Approve Posts and Comments in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderator_manage_pending_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_pending_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f10d448bf795dd9b2901cf8ccfa46da423f899d393ca86ea7f1af0159a2e0316
description: Moderation rules to review and approve content ensure that non-compliant and inappropriate content isn’t immediately visible to everyone in your Experience Cloud site. Posts and comments pending review aren’t displayed in the feed; only the author and moderators can see pending posts and comments in the feed. An author can see a pending comment on a pending post only if the author posted both. After you set up the rules, moderators can approve content directly in the feed and in Experience Workspaces.
products:
  - Experiences
release: "264"
---
# Review and Approve Posts and Comments in Your Experience Cloud Site

Moderation rules to review and approve content ensure that non-compliant and inappropriate content isn’t immediately visible to everyone in your Experience Cloud site. Posts and comments pending review aren’t displayed in the feed; only the author and moderators can see pending posts and comments in the feed. An author can see a pending comment on a pending post only if the author posted both. After you set up the rules, moderators can approve content directly in the feed and in Experience Workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68829e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68829e71 ">To approve, delete, or edit posts and comments that are pending review: An
              author can see a pending comment on a pending post only if the author posted
              both.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68829e71 ">Can Approve Feed Post and Comment</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68829e71 ">To approve, delete, or edit posts and comments that are pending review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68829e71 ">
              <p>Can Approve Feed Post and Comment</p>
              <p>AND</p>
              <p>Access Experience Management OR
                Manage Experiences OR Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of
                the Experience Cloud site</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Can Approve Feed Post and Comment permission applies not only to moderation but also to any Chatter feed a user can access. In other words, an assigned user can edit or delete any post or comment. They can take these actions whether in an Experience Cloud site or their internal Salesforce org, in any feed they have access to.

To set up a moderation rule to review and approve posts and comments, in Experience Workspaces, go to **Moderation** | **Rules** and create a content rule that uses the Review action. Here are some ways that you can use rules to review content.

Self-Service

Does your site allow members to self-register? You can set up a rule to review and approve questions from all your self-registering users. Use member criteria that includes only your guest user profile and filters for members who were created in the past seven days.

Have spammers ever attacked your site? Use member criteria that includes only your guest user profile and filters for members that have never contributed.

Partners

Want to ensure that your partners aren’t discussing a recent acquisition or other sensitive transactions? You can set up a rule to review posts and comments that include keywords such as “acquisition” or “merger.”

Employees

Does your site require HIPAA compliance? Set up your rules to review posts and comments from all your employees.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Users must have Manage Experiences or Create and Set Up Experiences permissions to create moderation rules.

_Pending Review_ is displayed in the header of the post or comment until it’s approved. Remember that while a post or comment is pending approval, the author can still edit or delete it, however they can’t comment on it. An author can see a pending comment on a pending post only if the author posted both. To prevent the author from editing the post or comment, you can disable feed post editing for certain users.

There are two ways to review and approve posts and comments.

- Use the preconfigured Pending Discussions Insights report on the Moderation Overview page in Experience Workspaces.
    
    To get this report, [install the Salesforce Communities Management (for Communities with Chatter)](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces.") package from the AppExchange. Use the Pending Discussions report to see all the posts and comments that are pending review. The report displays the contents of posts and comments so you can quickly assess whether that content is spam or harmless. You can then approve or delete the item directly from the report. You can also perform mass-action and approve multiple items at once.
- Approve posts and comments directly in the feed.
    
    In the feed, users with the Can Approve Feed Post and Comment permission see an extra action in the post or comment dropdown menu. If the item is inappropriate, they can delete it. If it has a typo, they can edit it.

After the item is approved, the author receives an email letting them know the item is approved and providing a link to it. Email notifications, such as @mentions notifications, are sent only after the item is approved.

#### See Also

- [Create Rules to Moderate Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_rules.htm&release=264.0.0&type=5 "Moderation rules help protect your site from spammers, bots, and offensive or inappropriate content. Create and modify rules for your Experience Cloud site to moderate member-generated content. Each rule specifies the member-generated content the rule applies to, the criteria to enforce the rule on, and the moderation action to take.")
- [Feed Post and Comments Editing Overview](https://help.salesforce.com/s/articleView?id=experience.collab_admin_feed_post_editing.htm&type=5&language=en_US)