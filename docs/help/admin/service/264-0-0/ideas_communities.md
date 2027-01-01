---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58fdc3ad3eb970a53c77b65b90e8f5bbc0bb6b9c726c75ce4e505cd87ffe54d9
title: Use Zones to Organize Idea Communities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ideas_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ideas_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de82b90794e55ac9e424f408fd721efcfb49e20106689ab7491965468053448e
description: Zones organize ideas and questions into logical groups, with each zone having its own focus and unique ideas and questions. Zones are shared by the Ideas, Answers, and Chatter Answers applications, allowing you to view and create zones from those locations.
products:
  - Service Cloud
release: "264"
---
# Use Zones to Organize Idea Communities

Zones organize ideas and questions into logical groups, with each zone having its own focus and unique ideas and questions. Zones are shared by the Ideas, Answers, and Chatter Answers applications, allowing you to view and create zones from those locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8260e59">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8260e59 ">To create or edit a zone:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8260e59 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with the Summer ’13 release, Chatter Answers and Ideas “communities” have been renamed to “zones.”

Professional Edition organizations can have only one internal zone. All other editions can have up to 50 zones shared between Ideas, Answers, and Chatter Answers. If you need more than 50 zones, contact Salesforce.

You can display a zone to the following types of users:

- Salesforce Experience Builder site users.
- Public users (requires setting up a Salesforce Site).
- Internal Salesforce users. Salesforce users can access all zones regardless of whether the Idea community is internal-only or displayed in a portal.
- Customer Portal or partner portal users.
- Salesforce console users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note You can’t use Salesforce sharing rules to restrict access to zones. When you create a zone, you can restrict access by selecting the portal where the zone appears. Only the users that are assigned to that portal (and internal Salesforce users) are able to access the zone, unless you expose it publicly using Salesforce Sites.

Users see zones, search results, and content that are associated with the context that is defined by their user profile:

- Idea community users see the zones that are associated with the Idea community that they’re signed in to.
- Internal users with permission to see Ideas can see all internal-only zones in the organization. If internal users sign in to an Idea community, they see only those zones that are associated with that community.
- Internal users with permission to see Chatter Answers can see all internal-only zones for the organization in the Q&A tab. If internal users sign in to an Idea community, they see only those zones associated with that community.
- Portal users can see the zones associated with their portal.
- Portal users with access to both a portal and an Idea community can see the zones associated with the portal or community that they’re currently signed in to.
- Users who are accessing the portal or Idea community through an API can access all zones that they have access to in all contexts.
- Global searches in the internal application that are performed by internal users return results from all ideas that are available within the organization. Searches performed by all other users in Salesforce Experience Cloud sites return results from the ideas that are available within the site.

#### See Also

- [Create and Edit Zones](https://help.salesforce.com/s/articleView?id=service.ideas_new_comm.htm&release=264.0.0&type=5 "Zones are shared by the Ideas, Answers, and Chatter Answers applications, allowing you to view and create zones from those locations. Answers can have only one zone displayed at a time. Supported editions allow up to 50 zones per organization.")