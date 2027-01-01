---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51ad6653df32ba7839d4005edbcdb7c82b69c5250c17de86f64ef4432d872d16
title: Related List - Single
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_related_record_list_single.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_related_record_list_single.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff3016980e674e65c8a4546013b300e174a1ce3862cf4b626709346d4130990d
description: The Related List - Single component shows a list of related records based on one specific object. For example, if you’re looking at a contact detail page, you can specify to see the cases related to that contact, without seeing all other types of related records. Use the Related List - Single component on an object page or on a custom page to add specific, related information in context for the page. Members can create records from the list and from lookups.
products:
  - Experiences
release: "264"
---
# Related List - Single

The Related List - Single component shows a list of related records based on one specific object. For example, if you’re looking at a contact detail page, you can specify to see the cases related to that contact, without seeing all other types of related records. Use the Related List - Single component on an object page or on a custom page to add specific, related information in context for the page. Members can create records from the list and from lookups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note A new version of the Related List - Single component is available in Experience Builder with the Winter ’21 release. If you use the old version of the component, shown as Deprecated in the component properties, the component still functions. If you delete your deprecated component, you must use the new version.

To see all related records, use the Record Related List component. When a user expands a related record, the detail page is displayed, which uses the Related List - Single component under the hood. The component can occasionally be empty. For example, if there aren't any records related to the current record, or if the current record was created in the last 24 hours, no related items populate the component.

1. Add the **Related List - Single** component to the page and select it.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Related List | The specific record type to retrieve and display for the page context. |
    | Layout Design | Layout width options to accommodate main body or narrow column placement of your component. |
    | Change Related List Display | Format presentation options for items in the list. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Related List - Single component:

![Related List - Single component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/related_record_list_single_component.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Row-level actions aren’t available on mobile for Experience Builder sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Related List - Single component isn’t supported for Files in the Salesforce mobile and tablet view.