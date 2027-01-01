---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab7513a155ca942442fc38f7b8c0180be507533ff62ffce2ad2c07fa15c6bcab
title: Site Case Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/ccf_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.ccf_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1e6714c18797ad7e64e54a800eceb476078b9896b12c83c71f979acdea5d48e
description: With the site case feed, agents and Experience Cloud site members see the lifecycle of a case from start to finish. All case interactions appear in a unified, chronological Chatter case feed. Site members benefit from the added functionalities of Chatter, while service features help agents provide efficient, personalized support. To use Site Case Feed, Chatter must be turned on in your org.
products:
  - Experiences
release: "264"
---
# Site Case Feed

With the site case feed, agents and Experience Cloud site members see the lifecycle of a case from start to finish. All case interactions appear in a unified, chronological Chatter case feed. Site members benefit from the added functionalities of Chatter, while service features help agents provide efficient, personalized support. To use Site Case Feed, Chatter must be turned on in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura and Visualforce sites</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

The site case feed gives Experience Cloud site users an intuitive environment where they can manage their cases. Internal and external users see the following interactions in the site case feed:

- Chatter text, file, and link posts
- Questions in Chatter that are associated with the case
- Case emails
    - In sites built on Aura, emails in the site case feed don’t display inline images or clickable links.
    - To learn more about case email visibility, see [Emails in the Site Case Feed](https://help.salesforce.com/s/articleView?id=experience.ccf_expose_case_emails.htm&release=264.0.0&type=5 "When you enable the site case feed for Aura and Salesforce Tabs + Visualforce, external users with access to a case see case emails in their feed. Emails in the site case feed include the email’s author, recipients, text, and time sent.").
- Read-only social posts on cases if your Salesforce admin enables them

**Site case feed in an Experience Cloud site built on the Customer Service template:**

![Community case feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/ccf_feed.png)

Using the publisher (1), users create posts and attach files to the case. The feed (2) comes fully equipped with Chatter’s collaboration tools: users can bookmark, like, and comment on posts, and mention other users. Images and comments appear inline, making it easy to scan the feed for details. The Attachments component (3) displays all case attachments.

When the site case feed is enabled, support agents can:

- Use the action in the console case feed to answer questions and create private and public Chatter posts on cases
- Expose or hide a published post or email in the site case feed of external users

- **[Set Up the Site Case Feed](https://help.salesforce.com/s/articleView?id=experience.ccf_set_up_community_case_feed.htm&release=264.0.0&type=5)**  
    The site case feed lets Aura and Salesforce Tabs + Visualforce site users and support agents see all case interactions in a unified feed. Also, agents can take more actions directly from the console. To set up the site case feed, make sure that Chatter is turned on in your org. Then enable site case feed and make sure that the case page in your site is properly configured.
- **[Emails in the Site Case Feed](https://help.salesforce.com/s/articleView?id=experience.ccf_expose_case_emails.htm&release=264.0.0&type=5)**  
    When you enable the site case feed for Aura and Salesforce Tabs + Visualforce, external users with access to a case see case emails in their feed. Emails in the site case feed include the email’s author, recipients, text, and time sent.

#### See Also

- [Set Up the Site Case Feed](https://help.salesforce.com/s/articleView?id=experience.ccf_set_up_community_case_feed.htm&release=264.0.0&type=5 "The site case feed lets Aura and Salesforce Tabs + Visualforce site users and support agents see all case interactions in a unified feed. Also, agents can take more actions directly from the console. To set up the site case feed, make sure that Chatter is turned on in your org. Then enable site case feed and make sure that the case page in your site is properly configured.")
- [Emails in the Site Case Feed](https://help.salesforce.com/s/articleView?id=experience.ccf_expose_case_emails.htm&release=264.0.0&type=5 "When you enable the site case feed for Aura and Salesforce Tabs + Visualforce, external users with access to a case see case emails in their feed. Emails in the site case feed include the email’s author, recipients, text, and time sent.")
- [Post on Cases and Experience Cloud Site Questions with the Experience Action in the Case Feed](https://help.salesforce.com/s/articleView?id=service.case_interaction_portal_post.htm&type=5&language=en_US)