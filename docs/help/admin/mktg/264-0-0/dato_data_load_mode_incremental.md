---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d26c3c744d55f01e177baacd0892413ceaeb483aca3df968da5221a62463fa3
title: Incremental Data Load Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_load_mode_incremental.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_incremental.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13a44d5239307286c3fad359d8ad79c7071f6d6043fb461e63de248d4430a5fd
description: If you want to add new data alongside the old data, use the incremental data load mode. With this mode, the new file supplements the old measurement data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Incremental Data Load Mode

If you want to add new data alongside the old data, use the incremental data load mode. With this mode, the new file supplements the old measurement data.

Use the Incremental data load mode only for certain use cases. Before selecting the Incremental mode, consult your account manager.

These tables show what happens when using Incremental mode.

**Existing data**

![existing\_data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_load_example1.png)

**Uploaded file**

![updated\_data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_load_example2.png)

The blue cells indicate data that differs from the existing data.

**After Incremental mode is applied**

![after\_increment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_load_example3.png)

The purple cells indicate incremented data.

For the existing main entity keys, the measurement data is incremented to the values included in the uploaded file. For example, the measurement values for media buy keys MB1 and MB3 were incremented, even though the number of impressions for MB3 hadn’t changed. The main entity key, MB4, was also inserted.

To determine whether to increment or insert a row, these items are considered:

- Data’s date
- Main entity key
- Entities that are linked to the main entity key in a many-to-many connection