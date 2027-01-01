---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34beb9842fd429e2df7dda27bd81077c09d31870f03beae6228289bf2bb7f908
title: Create Criteria to Moderate Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderator_manage_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderator_manage_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e1d71a31b3d03f83afe17ab152cd511763375c80e5d5707e2019ed3bef5a969
description: Create criteria that define keywords or groups of members. Criteria are used in rules to moderate member-generated content, such as posts and comments.
products:
  - Experiences
release: "264"
---
# Create Criteria to Moderate Your Experience Cloud Site

Create criteria that define keywords or groups of members. Criteria are used in rules to moderate member-generated content, such as posts and comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22418e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22418e84 ">To view, create, edit, and delete criteria:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22418e84 ">
              <p>Manage Experiences OR Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the Experience Cloud site</p>
            </td>

          </tr>
        </tbody>
      </table>

## Plan Your Use Cases

Before creating your member criteria, think about what you want to do.

- Do you want to protect your site from bots and spammers? Most spammers attack shortly after they’ve joined. Set up member criteria based on a user’s creation date.
- Do you want to review members’ first posts? Set up member criteria that target users without contributions.
- Do you want to moderate your internal users’ activity? Set up member criteria to include only your internal users.
- Do you want to be notified when a partner contributes for the first time? Set up member criteria to include only your partner users that don’t have contributions.

Before creating content criteria, think about what you want to moderate.

- Do you want to moderate profanities and slang? Set up separate keyword lists for each group of related words.
- Do you want to replace competitor product names with asterisks? Create a keyword list just for your competitor products.
- Do you want to monitor content for HIPAA compliance? Create a keyword list that alerts of possible HIPAA violations.

You can also use the Metadata API or Tooling API to set up keyword lists.

## Create Content Criteria

Create and modify content criteria that define offensive language or inappropriate content that you don’t want in your Experience Cloud site. Content criteria are used in rules to moderate member-generated content, such as posts and comments.

Some things to keep in mind:

- Your org can have up to 30 keyword list criteria. This limit is per org, not per Experience Cloud site.
- A keyword list can have up to 2,000 keywords.
- Capitalization and trailing punctuation are ignored when matching your keywords to user-generated content. For example, if your criteria include BadWord, it’s matched when a user types BADWORD or badword.

Set up content criteria to use in your moderation rules.

1. Open Experience Workspaces.
2. Click **Moderation** | **Content Criteria** | **New**.
3. Enter a name, unique name, and description for your criteria.
4. Click **Save**.
5. Update the keywords in your criteria.
    
    To add keywords, click **Add**.
    
    - Keywords can only be up to 100 characters and can include letters, numbers, spaces, and special characters.
    - Wildcard characters aren’t supported.
    - Separate keywords with commas or line breaks.
    - When adding keywords, you can copy and paste up to 32,000 characters at a time.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip To cover different variations of the same word, you can use special characters and spaces. For example:
    
    - bad-word
    - b@dword
    - b a d w o r d
    
    To delete keywords, select the keywords you want to remove, then click **Delete**.
    
    A message indicates how many keywords were added or failed to add, and the number of duplicates that were ignored. If your entire entry failed to save, review the keyword requirements and then submit again. Don’t worry about adding duplicates because they’re ignored.

To delete criteria, click **Del** from the Content Criteria page. If criteria are being used by a rule, you can’t delete them.

## Create Member Criteria

Create and modify member criteria to use in moderation rules. Target specific groups of members based on their user profile, user type, user creation date, or whether they've posted or previously commented in the Experience Cloud site. Use member criteria in your rules to help pin-point specific use cases, like reviewing posts only from your customer users who were created in the last seven days.

Some things to keep in mind:

- Your org can have up to 100 member criteria. This limit is per org, not per Experience Cloud site.
- Each member criteria can include up to 100 user conditions.

You can create criteria that include only user types and user profiles, or just filters. Or if you want it all, your criteria can include user types, user profiles, and filters. Let’s get started.

1. Open Experience Workspaces.
2. Click **Moderation** | **Member Criteria**, then click **New**.
3. Enter a name, unique name, and description for your criteria.
4. Select the types of user types or user profiles to include in your criteria.
    
    You can select any combination of types and profiles. Members are included when they belong to _any_ one of your selections.
    
    If you delete a profile in your internal org, the profile is also removed from your member criteria.
5. Select to filter your members by:
    
    - None—Select this option if you don’t want to filter the criteria using the other options. None is the default selection.
    - User creation date—Select this option to include only users that were created within a specific time frame. Enter the number of days since the user was created.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
        
        Note A user’s creation date might not be the same date they became a member of the Experience Cloud site. For example, you can have an internal user that was created 120 days ago who became a member of the site five days ago. For users that self-register, their creation date is the date they become a member of the site.
    - Members without site contributions—Select this option to include only members that haven’t posted or commented in the Experience Cloud site. Posts that are pending review don’t count as contributions until they’re approved.
    
    If you selected user types or user profiles, and you also select filter conditions, members are included only if they belong to one of the selected user types or profiles _and_ the filter condition.
6. Click **Save** to apply your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Let’s look at the following conditions:

- User Types: Partner
- User Profiles: Customer Community Plus Login User, Customer Community Plus User, and Customer Community User
- Filter By: User creation date is set to seven days since the user was created

This member criterion applies to:

- Partner users created in the last seven days
- Customer Community Plus Login User created in the last seven days
- Customer Community Plus User created in the last seven days
- Customer Community User created in the last seven days

You can use this member criteria in a rule to:

- Review and approve their posts
- Be notified of their contributions
- Flag all their contributions

To delete criteria, click **Del** from the Member Criteria page. If criteria are being used by a rule, you can’t delete them.