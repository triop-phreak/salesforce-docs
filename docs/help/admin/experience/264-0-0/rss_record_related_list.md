---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efc1f510a6828188e81051926b4aff8bae2da32127430abac6b0c599458e2257
title: Record Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_record_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_record_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ccd3491bb931c1c7666b893879bb65492a6819e0952c91b50a19d05cc71f581
description: The Record Related List component shows a list of all records that are related to a record. For example, if you’re looking at an account, you can see a related list of contacts, opportunities, and activity history for that account. Use the Record Related List component on a generic Record Detail page or on a custom page to show a list of related records. Members can create records from the list and from lookups.
products:
  - Experiences
release: "264"
---
# Record Related List

The Record Related List component shows a list of all records that are related to a record. For example, if you’re looking at an account, you can see a related list of contacts, opportunities, and activity history for that account. Use the Record Related List component on a generic Record Detail page or on a custom page to show a list of related records. Members can create records from the list and from lookups.

When a user expands the list of related records, the Record Related List page is displayed, which uses the Record Related List component under the hood. The component can occasionally be empty. For example, if there aren't any records related to the current record, or if the current record was created in the last 24 hours, no related items populate the component.

1. Select the **Record Related List** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Record ID | (Required) The ID of the parent record. |
    | Layout Design | Lay out width options to accommodate main body or narrow column placement of component. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Related Lists for Campaign members have quick filters to narrow your results for fast results, but the resulting views can’t be saved or shared.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Related Record List component:

![Sample related record list component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/record_related_list_component.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Record Related List row-level actions aren’t available on mobile for Experience Builder sites.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")