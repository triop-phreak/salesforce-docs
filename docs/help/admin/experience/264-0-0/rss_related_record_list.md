---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a2cd17979b46a8d61b3cdc072024dc9dfeb172a5c8ea039ea317a3e35791de2
title: Related Record List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_related_record_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_related_record_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ae174141dea0a3852b300c349ec51d075aa562a084f832ee45266ad1d80865
description: The Related Record List component shows, in a list, a single type of record related to a record. For example, if you’re looking at an account, you can see a related list of contacts for that account. Use the Related Record List component on a generic Related Record List page or on a custom page. Members can create records from the list and from lookups.
products:
  - Experiences
release: "264"
---
# Related Record List

The Related Record List component shows, in a list, a single type of record related to a record. For example, if you’re looking at an account, you can see a related list of contacts for that account. Use the Related Record List component on a generic Related Record List page or on a custom page. Members can create records from the list and from lookups.

When a user expands the list of related records, the Related Record List page is displayed, which uses the Related Record List component under the hood. The component can occasionally be empty. For example, if there aren't any records related to the current record, or if the current record was created in the last 24 hours, no related items populate the component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Using the Related List - Single component also allows you to show a single related list on a record. The Related List - Single component fills in the parent record ID dynamically, and allows you to select the related list you want to show.

1. Select the **Related Record List** component in the page you’re configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Parent Record ID | The ID of the parent record. |
    | Related List Name | Name of the related list. |
    | Breadcrumbs | Select to show breadcrumbs. |
    | Custom Title | Select to display the title in the header. |
    | Row Numbers | Select to show row numbers. |
    | Refresh | Select to display the manual refresh button. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Related Lists for Campaign members have quick filters to narrow your results for fast results, but the resulting views can’t be saved or shared.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Related Record List component:

![Related Record List component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/related_record_list_component.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Related Record List row-level actions aren’t available on mobile for Experience Builder sites.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")