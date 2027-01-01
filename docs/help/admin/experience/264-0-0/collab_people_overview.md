---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509c3c1aad1bc778d8c417eab3d75ec6019f2882c3b5b9db08152f3074efcb6c
title: People Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_people_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_people_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a273a55253100ca7b38e23f9fdd909c15187ad177ead0a5e6a96fa6e6672189b
description: The People tab and the People list on the Chatter tab show a list of recently viewed users in your organization. If your org has 25 people or fewer, these lists show everyone.
products:
  - Experiences
release: "264"
---
# People Overview

The People tab and the People list on the Chatter tab show a list of recently viewed users in your organization. If your org has 25 people or fewer, these lists show everyone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- To view someone’s profile, click their name or photo.
- In profile view, if you want to see a person's updates in the Chatter feed, click **Follow**. In Lightning Experience, after you click **Follow**, click the plus sign next to What I Follow. In both environments, you can't follow [customers](https://help.salesforce.com/s/articleView?id=experience.collab_external_overview.htm&release=264.0.0&type=5 "Chatter customers are people outside your company's email domains. Customers can see only the groups they're invited to. They can interact only with members of those groups. Customers can’t see any Salesforce information.").
- In profile view, to stop seeing a person's updates in the Chatter feed, click **Following**. In Lightning Experience, after you click **Following**, click the check mark next to What I Follow.
- To sort the list, click a column header, for example, the **Full Name** column sorts alphabetically by first name. By default, the list is sorted alphabetically, in ascending order.
- Search for users by entering a first or last name in the search box at the top of the page. The list automatically filters based on what you type.
- As of Spring ’19 external users appear in the user lookup for people who use Lightning Experience.
- Your organization’s size determines what you see in the people list. For example, in the largest organizations, we don’t display any users until you start searching for a person’s name. We count all Salesforce user license types when calculating the approximate number of users, including internal users, Experience Cloud site users, and Chatter users.
    
      
    | Approximate number of users | Defaults to view | All People filter defaults to |
    | --- | --- | --- |
    | 25 or fewer | All People | Everyone in the organization |
    | 26 to 25,000 | Recently Viewed People | People whose profiles you recently viewed |
    | More than 25,000 | Recently Viewed People | No one until you start searching |
- [Invite people](https://help.salesforce.com/s/articleView?id=experience.collab_invite.htm&release=264.0.0&type=5 "If enabled by your administrator, you can invite people to use Chatter who also work for your company but don't have Salesforce licenses.") to join your Chatter network. Invited users can view profiles, post on their feed, and join groups, but they can't see your Salesforce data or records.
- View the people that Chatter recommends that you follow. Click **More** in the Recommended People section to view all of your recommendations. If no recommendations appear, then you're already following all the recommended people.

Chatter, Profile, People, Groups, and Files tabs are available by default in the Chatter app. If you don’t see Chatter, you can open it using the App Launcher at the top-right corner of any page. If your administrator has added these tabs to other apps, you see the tabs in those apps unless you previously customized your display. In that case, you can add the tabs to those apps.

Not every Lightning Experience feature is in the Salesforce mobile app. Find out what’s different between desktop and mobile for People and Profiles. When using People to view profiles, you can’t:

- Edit profile information in Salesforce for iOS.
- Upload a profile photo using the Good Access™ secure mobile browser.
- Hover on user profile photos to quickly see user information.
- Use custom profiles.
- Filter the Following related list on your profile.

#### See Also

- [Moderate Chatter Free Users](https://help.salesforce.com/s/articleView?id=experience.collab_moderate.htm&release=264.0.0&type=5 "A moderator is a Chatter user with some additional privileges.")