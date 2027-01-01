---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6de70d72d3a90b7b60c58327282e393dfe01ae65c516a16c94f3130ee4e7be41
title: User Profile Knows About
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_knowledgeable_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_knowledgeable_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b436349d4771ccb86c283b1dc407507922e80d4604422bcbf2b9d8b33d805edc
description: Allow site members to endorse and recognize experts using the widget directly on a member’s profile page.
products:
  - Experiences
release: "264"
---
# User Profile Knows About

Allow site members to endorse and recognize experts using the widget directly on a member’s profile page.

After you have enabled Knowledgeable People, site members can endorse one another for both new and existing topics on their site's user profile page. The profile page displays all the topics the site member is knowledgeable about.

Use the component to enter a new topic for endorsement. You can also view the number of endorsements that have been received for each topic that a member has been marked knowledgeable about. To add or remove endorsements, members can click the thumbs up button. Site members aren’t able to endorse themselves on any topic.

1. Do one of the following:
    - To display the Knows About list within the User Profile component, select that component.
    - To display the list elsewhere on the profile page, drag the User Profile Knows About component to the desired location.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | User ID | The user profile ID. Typically, this field is automatically populated with the record ID when the page loads. |
    | Title | Enter a title for the component. The default text is Knows About. |
    | Maximum Topics Displayed | Enter the maximum number of topics listed for each user, up to a limit of 10. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Site members can’t opt out of being shown as knowledgeable about specific topics.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Knows About component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/knowledgeable_about_communities.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")