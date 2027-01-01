---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4c80c6e4379c890e0409d24b2e0b206097b9f028dd0b10b18c1dcfffd64e191
title: Identifying Underlying Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_underlying_identify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_underlying_identify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95d7e2e8a43c3d9609268979c8de027890481233d1db22858b33aff7579c81b
description: You can differentiate between different types of entities, by looking at the naming convention of the entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Identifying Underlying Entities

You can differentiate between different types of entities, by looking at the naming convention of the entity.

For example, here you can see 5 calculated dimensions were created for this app.

![entity1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_underlying_example.png)

The number appearing after the underscore in the entity is the installation ID of the related app.

![entity\_id](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_underlying_id.png)

If you open an installed app, for example, Social Intelligence, you can see this number in the URL of the related app.

![entity\_edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_underlying_edit.png)

You can also use this number to search for all the underlying entities related to a specific app. For example, if you want to find the calculated measurements that were created for app ID 1873, filter the name to 1873 and then search for all the calculated measurements.

![entity\_calc](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_underlying_edit_calc.png)