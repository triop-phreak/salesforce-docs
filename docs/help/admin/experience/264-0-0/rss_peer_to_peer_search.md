---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60367b86bd8537dadc1fdce4985dda2d11f85dd4024c446bb57bb60691c3e4f6
title: Global Search for Peer-to-Peer Communities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_peer_to_peer_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_peer_to_peer_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b33e8e8accba0eff55cbf6ad69019a5fefe386b8fae5d3aa8a7d1ec0cd66817
description: Global Search for Peer-to-Peer Communities lets your users search for articles, discussions, and any object available to your site members and made searchable. The component is separate and distinct from the overall header, making it easy to customize to a site’s needs.
products:
  - Experiences
release: "264"
---
# Global Search for Peer-to-Peer Communities

Global Search for Peer-to-Peer Communities lets your users search for articles, discussions, and any object available to your site members and made searchable. The component is separate and distinct from the overall header, making it easy to customize to a site’s needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Global Search for Peer-to-Peer Communities component replaces the Search & Post Publisher component, which was deprecated in Winter ’18.

Autocomplete search accounts for partially matching terms and non-adjacent terms.

1. In the page that you’re configuring, select the **Global Search for Peer-to-Peer Communities** component.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Placeholder Text for Search Field | Enter the text that appears in the search box. The default text is Search... |
    | Autocomplete Search | Click to expand the section with autocomplete search properties. |
    | Use autocomplete in searches | Select to let users see suggested search results as they type search terms. |
    | Maximum Autocomplete Results | Enter the maximum number of suggested results displayed on each tab during a search. The default is 6. An equal number of questions, articles, and objects are displayed in the combined results tab. If a type doesn’t have enough results, results of other types are displayed to reach the maximum number. This functionality is available only in the Winter '16 and later versions of Experience Builder templates. |
    | Limit autocomplete search results to Discussions and Articles | Select to show only discussions and articles in autocomplete results. |
    | Objects in Autocomplete Results | Click **Add** to add searchable Salesforce objects to your site’s autocomplete results. To edit an object, click the object name. In the edit window, you can change to another type of object and you can mark the object as **Publicly available**. To select a different object type, click the object name and select from the list. To make results of that object type available to guest users, select **Publicly available**. |
    | Ask Experience | Click to expand the section with properties regarding asking the site. |
    | Show footer during search | Select to display the footer that gives members an option to ask the site a question. |
    | Post to Ask the Experience | Enter the text that invites users to post a question to the site or to customer support. The default is: Don’t see what you're looking for? |
    | Create Your Question Prompt | Enter the text that users click to ask a question. The default is: Ask a question. |
    | Create Your Sign-In Prompt | Enter the text that directs users to a login page before they ask a question. The default is: Sign in to ask a question. |
    | Allow members to add topics | Select to show a topic area at the bottom of the question and to allow members to add topics. |
    | Expand Details section by default | Show the full question Details section. Users can collapse and expand this section as they choose. |

With global search from your internal org, you can get uneven results when searching for a site User record. Here’s why and what you can do about it. Each site has a unique network ID. When you create a site user through **Contact record** | **Create External User**, the new User record is assigned to a site's network ID.

Global search looks for records in the internal org, which has a different network ID than the site. A global search doesn't search inside sites. Since the User record is associated with a site network ID, global search doesn't return results for that record.

The workaround is to create User records in the internal org, and then associate the records to a site. You can associate an internal User record to a site by linking the internal record to a Contact record. After you forge the link, you can find the User record through global search. The User record's network ID is now associated with the internal org.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")
- [Enable Search Autocomplete for Guest Users](https://help.salesforce.com/s/articleView?id=experience.networks_search_autocomplete_guest.htm&release=264.0.0&type=5 "Sometimes you want your Experience Cloud site’s guest users to benefit from the suggestions that come from autocomplete on their search terms. To make it happen, you must explicitly make result types publicly available. For example, when you want guest users to see suggestions for Knowledge articles, you can set up your search component so that Knowledge results are public. After you set up autocomplete, search shows any Knowledge articles that match a guest user’s search terms in autocomplete suggestions.")