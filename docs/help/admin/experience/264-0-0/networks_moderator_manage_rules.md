---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89c767e7777e2cd0a7c4178b643c2e55d3b53f6627eb255a7b91feb299ff2f22
title: Create Rules to Moderate Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderator_manage_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8934831ff39b5742efbce4d27390d7e960916577f9cbcbae63f053a032f7299
description: Moderation rules help protect your site from spammers, bots, and offensive or inappropriate content. Create and modify rules for your Experience Cloud site to moderate member-generated content. Each rule specifies the member-generated content the rule applies to, the criteria to enforce the rule on, and the moderation action to take.
products:
  - Experiences
release: "264"
---
# Create Rules to Moderate Your Experience Cloud Site

Moderation rules help protect your site from spammers, bots, and offensive or inappropriate content. Create and modify rules for your Experience Cloud site to moderate member-generated content. Each rule specifies the member-generated content the rule applies to, the criteria to enforce the rule on, and the moderation action to take.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93352e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93352e84 ">To view, create, edit, and delete rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93352e84 ">
              <p>Manage Experiences OR Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the Experience Cloud site</p>
            </td>

          </tr>
        </tbody>
      </table>

Your Experience Cloud site comes populated with content and rate limiting moderation rules that block, flag, freeze, replace, or review banned keywords. Simply activate the rules and they’re ready to go. You can customize both the rules and the list of banned keywords in the Rules section of the Moderation workspace.

Alternatively, you can create your own custom moderation rules as needed. You can also use the Metadata API or Tooling API to set up content rules.

If your Experience Cloud site uses the Customer Service template, moderation rules apply to questions and group posts created by your members. If your Experience Cloud site uses Salesforce Tabs + Visualforce, moderation rules can also run on publisher actions.

Some things to keep in mind:

- Your org can have up to 30 rules. This limit is per org, not per Experience Cloud site. This limit includes both content rules and rate rules.
- Each content rule can have up to 3 keyword criteria and 10 member criteria.
- Preconfigured moderation rules apply only to feed posts, comments, and polls.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Before creating a rule, we recommend that you create criteria to use in the rule.

## When Do Moderation Rules Run?

Rules that block content run first, followed by rules to review and approve content, then rules that replace content, and last by rules that flag content.

If two or more rules perform the same action, the oldest rule runs first, based on the date the rule was created. Rules to replace content don’t run when the content also applies to a review rule—we want moderators to review the original content. On the server, Salesforce executes Experience Cloud site rules within the standard order of execution.

#### See Also

- [Translate Metadata Labels](https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms.htm&type=5&language=en_US)
- [Create Criteria to Moderate Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_criteria.htm&release=264.0.0&type=5 "Create criteria that define keywords or groups of members. Criteria are used in rules to moderate member-generated content, such as posts and comments.")

## Create or Modify Content Rules

To block, replace, flag, or allow you to review and approve member-generated content, create content rules.

1. Open Experience Workspaces.
2. Click **Moderation** | **Rules**.
3. Click **Edit** next to an existing rule. To create a rule, click **New** | **Content Rule**.
4. Add or update the rule details, including a unique name that’s used by the API, and select **Activate Rule** to enable the rule.
5. In Rule Conditions:
    - Specify which types of member-generated content this rule applies to. Posts and comments only apply to content created in groups and user profiles. All feed types, such as polls and links, are supported.
    - Choose whether to block content from being published, allow reviewers to approve the content before it’s published, replace keywords with asterisks, or flag inappropriate content.
    - Specify the message that your member sees when their content is blocked. If you don’t specify a message, the member sees the standard message: “You can’t use %BLOCKED\_KEYWORD% or other inappropriate words in this site. Review your content and try again.” The %BLOCKED\_KEYWORD% variable displays up to 5 blocked words. You can also use this variable in your own custom message.
        
        For international sites, you can translate this message. From Setup, enter Translate in the Quick Find box, then select **Translate**. To provide a translation for the message, select the Moderation Rule setup component and expand the site the rule belongs to.
6. In Criteria, specify member criteria and content criteria to enforce this rule. Think about who the rule applies to and the specific keywords involved.
7. Save your changes.

Keep the following things in mind:

- If you activate a content rule without specifying member criteria, the rule applies to all members.
- If you activate a content rule without specifying content criteria, the rule either:
    - Stops members from creating posts and comments entirely
    - Sends all posts for review
    - Flags all posts and comments
- If you select member criteria and content criteria, the rule applies only when both criteria are met.
- Specifying criteria is optional. However, we recommend that you include criteria in your rules to target specific members and content.

## Create Rate Limit Rules

To monitor and limit how frequently member-generated content is created, create or modify rate rules. Rate rules protect your Experience Cloud site against spammers and bots that attack your site by posting the same message multiple times in a row. You can create rate rules to notify your moderators of suspicious spammer-like behavior or freeze a member on the spot.

Each rate rule controls two actions: notification and freeze. You can set up your rate rule for both actions or just one. You can apply the rule to: posts, comments, files, and private messages. In Experience Cloud sites that use the Customer Service template, you can apply rules to questions and answers.

1. Open Experience Workspaces.
2. Click **Moderation** | **Rules** then click **New** and select **Rate Rule**.
3. In Rule Conditions:
    - Specify which types of member-generated content this rule applies to. Posts and comments only apply to content created in groups and user profiles.
    - Specify the member criteria that trigger this rule. If you activate a rate rule without specifying member criteria, the rule applies to all external users. If you activate a rate rule without specifying member criteria, the rule applies to all external users.
        
        Spammers are typically new members. We recommend creating member criteria that only include customer users that were created in the last seven days.
    - Specify the time frame that the rule applies to. Determine how much content can be created within that time frame before the moderator is notified. Determine how much content can be created before the member is frozen.
        
        When members are frozen, they’re frozen in all sites that they’re a member of.
        
        Emails are sent to users with the Moderate Experience Users permission. Make sure that you assign your moderators this permission. Emails are sent even if a user has turned off Chatter emails.
4. Activate the rule.
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

Let’s use the following rate rule as an example.

- Applies To: Posts and private messages
- Member Criteria: Customer users created in the past 7 days
- Content Creation Time Frame: 3 minutes
- Notify Moderators: 6
- Freeze Members: 10

With this rate rule, here’s what happens when a member reaches your limits.

  
| In the span of 3 minutes, a member creates... | Is the moderator notified? | Is the member frozen? |
| --- | --- | --- |
| 4 posts and 2 private messages | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) | ![Crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/crossmark.png) |
| 6 posts | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) | ![Crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/crossmark.png) |
| 6 comments | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) | ![Crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/crossmark.png) |
| 8 posts and 2 private messages | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) |
| 10 posts | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) |
| 10 comments | ![Crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/crossmark.png) | ![Crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/crossmark.png) |

A rate rule with these values protects the site from spammers and bots but also allows you to help your new members. Maybe a non-threatening member posted a question over and over hoping to get it answered faster. Rate rules do more than protect—they let you help members in need.

Here’s a rule set up just for private messages.

- Applies To: Private messages
- Member Criteria: Customer users created in the past 3 days
- Content Creation Time Frame: 15 minutes
- Notify Moderators: 1
- Freeze Members: 3

This rate rule protects the site from spammers that attack via private messages.

If your rate rule doesn’t take immediate effect, give it time. If you set up a rate rule to freeze members when they create content 10 times in 3 minutes. It’s possible for a member to create 9 items towards the end of the first 3-minute time frame. In this case, the member isn’t frozen until they post another 10 items in the second 3-minute time frame.

Check the member criteria you’re using. For example, let's say you have a rate rule that uses member criteria to filter for members without contributions. After a member’s first post or comment, the rule doesn’t apply to the member anymore, so the member doesn’t reach the freeze limit you set.