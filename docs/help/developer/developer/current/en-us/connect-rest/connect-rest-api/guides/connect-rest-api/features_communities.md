---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65338287b489a32c0bf056c78166e313a5b8d55cc2f35169b186887eee9fdaed
title: Experience Cloud Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_communities.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_communities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da4dd5a9aed766c9a0f46ab65a9136cdea626441b77ef29b308c2e394e98c897
products:
  - Salesforce Platform
---
# Experience Cloud Sites

Salesforce Experience Cloud lets you create branded digital experiences to share information and collaborate with people who are key to your business processes, such as customers, partners, or employees. Whether you call it a portal, help forum, support community, or something else, an Experience Cloud site is a great place to connect with the important folks in your life.

You can request many Connect REST API resources within a specific Experience Cloud site. For example, you can make requests to CMS and Chatter resources within a specific site. If a resource is available in a site, its documentation includes a resource that starts with `/connect/communities/{communityId}` or `/connect/sites/{siteId}`.

Some Connect REST API resources are available only within a site. These include resources for flagging and moderating content, using managed topics, and getting information about a user’s reputation. Resources that are available in sites are available whether you allow access without logging in or not.

- **[Example: Create and Schedule Custom Recommendations with Audiences](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_create_custom_rec.md)**  
  This example creates and schedules a custom recommendation with audiences.
- **[Example: Create a Topic Hierarchy in Experience Cloud Sites](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_create_topic_hierarchy.md)**  
  This example creates a topic hierarchy in an Experience Cloud site.

## See Also

- [Build the Resource URL](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_building_url.md)
