---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dd69af604b458bac060bf63d81b7c88bbe07a714d853f9154008fb00bb1f721
title: Data Graph Tag Propagation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_tag_propagation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_tag_propagation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d86bcb61782674e9857a324cbe37355c6a92262a28c6e8447089d9fc4db4984
description: A data graph supports access and security management through tag-based controls, similar to how calculated insight objects (CIOs) are managed. Row-level security (RLS) defined on participating DMOs isn’t automatically enforced in data graphs. Depending on the level of data protection required, administrators can enforce access by using tag propagation.
products:
  - Data 360
release: "264"
---
# Data Graph Tag Propagation

A data graph supports access and security management through tag-based controls, similar to how calculated insight objects (CIOs) are managed. Row-level security (RLS) defined on participating DMOs isn’t automatically enforced in data graphs. Depending on the level of data protection required, administrators can enforce access by using tag propagation.

When you create a data graph, it pulls in fields from various data model objects (DMOs) and CIOs. Only the fields explicitly projected into the data graph are materialized and available at query time. To enforce access controls, the system evaluates user permissions based on tags associated with the projected fields, participating DMOs, and CIOs. Tags from all fields and source DMOs and CIOs are copied to the data graph records. However, if a new tag is added to a DMO after the data graph has already been created, that tag will not automatically propagate to the data graph. In such cases, manual propagation is required so that the data graph reflects the updated tagging.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important

If a user doesn’t have access to any required tag from a participating DMO or CIO, the entire data graph is inaccessible to that user.

DMO-level RLS policies aren’t applied to data graphs. Data graphs enforce access exclusively through tag-based controls on projected fields.

#### See Also

- [_Salesforce Help_: Tag Propagation in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_tag_propagation.htm&release=264.0.0&type=5 "Tag propagation helps maintain consistent data classification by extending tags from a primary data object to related or downstream objects and fields. This ensures that related objects in your data model carry the same metadata labels and reduces the need for repetitive tagging.")