---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 297c364e6597bc8b7e2865c42195476bef13790c8f0997a9ddc6cc56c330fd28
title: Displaying Custom Columns and Configuring Filterable Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_displaying_custom_columns_and_configuring_filterable_attributes_232871.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_displaying_custom_columns_and_configuring_filterable_attributes_232871.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9429faa488609f13027cd1f7aaae716fb1f6baed2f53dacb57af27f52a20c4ec
description: Industries Order Management gives you the ability to configure the display columns in the Manual Queues page for manual tasks and fallout tasks. This lets you see the error code for each fallout task.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Displaying Custom Columns and Configuring Filterable Attributes

Industries Order Management gives you the ability to configure the display columns in the Manual Queues page for manual tasks and fallout tasks. This lets you see the error code for each fallout task.

The Manual Tasks Queue is displayed using the following configurations:

- Manual Task Queue Facet: Holds the displayed attributes of the manual task and is associated with the Manual Task Queue Object Type.
- Manual Task Queue: Holds the filterable attributes and the displayable filter attributes that are specified in the Manual Task Facet. To view the filterable attributes of Manual tasks, configure the "Displayed Filter Fields" of the Manual Task queue.

By default, only the display attributes specified in the Manual Task Facet are shown for manual tasks. To view the filterable attributes of Manual tasks, configure the **Displayed Filter Fields** section of the Manual Task queue.

- _OM Plus_: the filtering data does not repopulate when you change the filter keys (in OM Standard it does). Only newly created or modified manual tasks will use the new filtering data.
- _OM Plus_: sorting is not available for referenced properties such as "Order Name", "Order Item Name", and so on.
    
    To filter manual tasks, you must add them as filtered properties in the manual queue. Doing so stores additional filter data for the manual tasks when they are created or updated.
    
    To view them, add them to the displayed filter attributes.
- _OM Standard_: sorting is not available for text area fields, like condition data.
- _Both Om Plus and Standard_: The displayed filtered values are plain text while the other column headings can also be hyperlinks.
- _Both Om Plus and Standard_:The search is case sensitive, and it searches items that start with the key words. For example, if you search for "band", it will find "bandwidth", "band23", and so on.

- **[Configure filterable attributes in OM Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_filterable_attributes_in_om_standard_232901.htm&release=264.0.0&type=5)**  
    In OM Standard, configure filterable attributes from the **Manual Queues** app.
- **[Configure filterable attributes in OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_filterable_attributes_in_om_plus_232937.htm&release=264.0.0&type=5)**  
    In OM Plus, configure filterable attributes from the **Manual Queues** app.