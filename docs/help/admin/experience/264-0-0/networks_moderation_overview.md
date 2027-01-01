---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa653b0a90bfa710209e5d4e8eac2562f34f9d03443914616e6f95e3c79f2625
title: Experience Cloud Site Moderation Strategies and Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderation_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderation_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f94f7279324bd5575e3e16894284c875110828af858e7cd18b74086cc38da76
description: Moderation allows you to empower members of your Experience Cloud site to monitor content and ensure that it’s appropriate and relevant. Set up rules to automate moderation and do the heavy lifting for you.
products:
  - Experiences
release: "264"
---
# Experience Cloud Site Moderation Strategies and Tools

Moderation allows you to empower members of your Experience Cloud site to monitor content and ensure that it’s appropriate and relevant. Set up rules to automate moderation and do the heavy lifting for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Moderation is crucial for an Experience Cloud site to thrive. You need active moderators who are willing to spend time ensuring that the members and content in your site are appropriate and helpful. It’s also critical to empower members to speak up when they view something as inappropriate or offensive.

With moderation, you can:

- Designate specific users as moderators so that they can closely monitor the site
- Allow members to flag posts, comments, files, and messages that are inappropriate or spam
- Allow moderators to review and act on flagged items, such as deleting a post, comment, or file
- Allow group owners and managers to moderate within their groups
- Create rules and criteria to automatically block, flag, replace keywords in member-generated content, such as posts or comments
- Create rules to review and approve content from specific members
- Track flagging and moderation activity within your site

To limit the size and types of files allowed in your site, in Experience Workspaces, go to **Administration** | **Preferences**.

To report on moderation activity in your sites, you can use the preconfigured reports from AppExchange. For more information about the AppExchange package, see [Report on Experience Cloud Sites with AppExchange Packages](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces."). You can also query flagged content or activity using the API, or create a custom report type using Networks as the primary object.

If you want to create custom advanced moderation logic for your Experience Cloud site, you can create triggers that flag content. Custom triggers run behind the scenes and don’t require you to allow your members to flag content.

If your org is using Transaction Security, moderation offers some of the same functionality. Transaction Security and moderation can be used at the same time.

- **[Track Experience Cloud Site Activity with the Moderation Overview Page](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_overview_intro.htm&release=264.0.0&type=5)**  
    Moderation Insights are arranged in clickable tiles on the Moderation Overview page in Experience Workspaces. View the entire picture of your site’s moderation activity at a glance and take action on day-to-day moderation tasks.
- **[Enable Members to Flag Items in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_enable.htm&release=264.0.0&type=5)**  
    Turn on flagging for your Experience Cloud site to let members flag posts, comments, files, and messages that they deem inappropriate.
- **[Create Criteria to Moderate Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_criteria.htm&release=264.0.0&type=5)**  
    Create criteria that define keywords or groups of members. Criteria are used in rules to moderate member-generated content, such as posts and comments.
- **[Create Rules to Moderate Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_rules.htm&release=264.0.0&type=5)**  
    Moderation rules help protect your site from spammers, bots, and offensive or inappropriate content. Create and modify rules for your Experience Cloud site to moderate member-generated content. Each rule specifies the member-generated content the rule applies to, the criteria to enforce the rule on, and the moderation action to take.
- **[Review and Approve Posts and Comments in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_pending_content.htm&release=264.0.0&type=5)**  
    Moderation rules to review and approve content ensure that non-compliant and inappropriate content isn’t immediately visible to everyone in your Experience Cloud site. Posts and comments pending review aren’t displayed in the feed; only the author and moderators can see pending posts and comments in the feed. An author can see a pending comment on a pending post only if the author posted both. After you set up the rules, moderators can approve content directly in the feed and in Experience Workspaces.
- **[Moderate Flagged Items in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_flagged_items.htm&release=264.0.0&type=5)**  
    Moderators can review and act on flagged items in their Experience Cloud sites.
- **[Set Up Apex Triggers for Flagging Items](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_flag_triggers.htm&release=264.0.0&type=5)**  
    Use triggers to create custom advanced moderation logic that automatically flags items in your Experience Cloud site.
- **[Experience Pulse](https://help.salesforce.com/s/articleView?id=experience.networks_community_pulse.htm&release=264.0.0&type=5)**  
    Experience Pulse displays metrics at the top of Workspaces. Click a metric to open the corresponding report or dashboard for more information or to take action. Customize the displayed metrics or create ones to meet your needs.
- **[Experience Cloud Site Moderation Limits and Limitations](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_limitations.htm&release=264.0.0&type=5)**  
    Moderation limits ensure that your Experience Cloud site performs optimally.

#### See Also

- [Assign a Moderator](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_assign.htm&release=264.0.0&type=5 "Make one or more people moderators in your Experience Cloud site so they can keep an eye on its content.")
- [Assign an Experience Cloud Site Manager](https://help.salesforce.com/s/articleView?id=experience.networks_community_manager_assign.htm&release=264.0.0&type=5 "To assign a user as an Experience Cloud site manager, give them the Manage Experiences permission.")
- [Limit Files in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_enable_file_limits.htm&release=264.0.0&type=5 "Restrict the size and types of files that your members can upload. This list of file types lets you control what your members upload and also prevents spammers from polluting your Experience Cloud site with inappropriate files.")