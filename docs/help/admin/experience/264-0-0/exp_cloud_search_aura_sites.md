---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31d4cdd41c4fb83d35cb8a6461fbd032fb1c0743a63ec370879a5b7600053725
title: Allow Users to Search Aura Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_search_aura_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_search_aura_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d816b8bb89ab5f4c76a75de603da32f8dd37906790fc25b4618a81a80e7bbee0
description: Search in Aura sites depends on the type of template you use.
products:
  - Experiences
release: "264"
---
# Allow Users to Search Aura Sites

Search in Aura sites depends on the type of template you use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Searching for Objects in Experience Cloud Aura Sites

Objects must be searchable in Lightning Experience and supported in templates to be searchable in Experience Cloud sites.

In addition to being marked as searchable, more setup is required to make objects discoverable for guest users. For more information, see Enable Search Autocomplete for Guest Users.

Enable search filters to make an object in the internal org searchable in your site. To make custom objects searchable, the object must be related to a tab in the internal org. ![Search field on a Salesforce Object page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/search_field_on_object_page.png)

## Filtering Search Results in Aura Sites

Experience Cloud Aura site users can filter their search results for Accounts, Cases, Contacts, Dashboards, Files, Knowledge, Leads, Opportunities, People, and Tasks. Search filtering for sites is on by default. To add search filters to the Search Filter layout, enter Search Layouts in the Object Manager search box and select the object that you want to add a filter to. Add the fields that users want to filter to the Search Results layout. Supported field types are checkbox, phone number, picklist, text, and URL. You can’t filter encrypted fields.

To enable topic filters, site admins must turn on **Allow topic filtering for Lightning Knowledge search results**. You can find this site preference on the Administration page of your site’s Experience Workspace. For more information, see Access Experience Workspaces.

To increase search performance, enable Einstein Search for Knowledge. Admins can add more topics for search to filter. They can add more topics in Content Management and include articles to that topic, which advances search when site members filter out more topics. Keep in mind, guest user knowledge searches return results for article titles only. The body of the article isn’t searched.

Search results include all the records and files that a site member has access to, such as:

- Files that they own or are shared with them directly.
- Files they can access from a library.
- Files associated with records they have access to.
- Files shared with groups or sites they’re members of.

## Troubleshooting Global Search on Aura Sites

Global search looks for records in the internal org, which has a different network ID than the site. Users created through the contact record of a site are assigned to the site’s unique network ID. If you’re searching for a site user with global search, you get the user associated with the global network ID instead of the site’s network ID. To avoid getting results you don’t want, create User records in the internal org, and then associate the records to your site. Link the internal record to a Contact record to associate the record to your site. After you link both records, you can find the User record through global search and the User record's network ID is now associated with the internal org.

## Searching the Customer Service Template in Aura

Keep the following in mind when searching the Customer Service template in Aura:

- The Search Results component only shows search results from articles and discussions.
- Articles must be associated with a topic in Topic Management to surface in the Search Results component.
- The Global Search Results component allows site members to see search results. Results can also be shown on separate tabs for Accounts, Cases, Contacts, Feeds (discussions), custom objects, and any other object that’s exposed in the site.
- You must associate a tab to a custom object to make it searchable in global search.
- The Search & Post Publisher component gives you the option to set up autocomplete search results. These suggested search results are based on the objects made searchable in the site, and included in autocomplete search.

- **[Set Up Search Pages for Aura Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_configure_aura_searches.htm&release=264.0.0&type=5)**  
    In Experience Cloud sites created with Aura templates, use the Global Search Box and Global Search Results components to create a search page for your visitors.
- **[Enable Search Autocomplete for Guest Users](https://help.salesforce.com/s/articleView?id=experience.networks_search_autocomplete_guest.htm&release=264.0.0&type=5)**  
    Sometimes you want your Experience Cloud site’s guest users to benefit from the suggestions that come from autocomplete on their search terms. To make it happen, you must explicitly make result types publicly available. For example, when you want guest users to see suggestions for Knowledge articles, you can set up your search component so that Knowledge results are public. After you set up autocomplete, search shows any Knowledge articles that match a guest user’s search terms in autocomplete suggestions.
- **[Add the Global Search Box to Your Customized Experience Cloud Site HTML Header](https://help.salesforce.com/s/articleView?id=experience.networks_custom_search_box.htm&release=264.0.0&type=5)**  
    If you customize your Experience Coud sites with an HTML header, you hide the global search box. To take advantage of this search functionality, add a form to your custom header.