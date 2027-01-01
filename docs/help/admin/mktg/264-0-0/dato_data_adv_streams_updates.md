---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a055597e65a9b7dad1f2b38ad72769502eb0da2a98516955a6506bd4711d1a0
title: Data Load Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b49ae85e43288e39fa5efca882847321227d46c4b5ddf5e96709a8246208159e
description: When Marketing Cloud Intelligence receives new data, it checks whether the dates contained in the file are new or if they overlap with a previous file that was processed. If the dates are new, the information is added to the data stream. If the dates are already accounted for, the specified load mode determines how the new data is displayed.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Load Modes

When Marketing Cloud Intelligence receives new data, it checks whether the dates contained in the file are new or if they overlap with a previous file that was processed. If the dates are new, the information is added to the data stream. If the dates are already accounted for, the specified load mode determines how the new data is displayed.

These load modes are available.

- **Replace**—Overwrites the existing data with the new data based on overlapping dates. This mode is the default, and the most commonly used.
- **Upsert**—Inserts the new data by updating the main entity keys that exist in previous files. New main entity keys are inserted as new rows of data.
- **Incremental**—Adds the new data alongside the old data.
- **Total Replace**—Deletes the existing data every time data is ingested.

- **[Apply a Data Load Mode to Your Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_apply.htm&release=264.0.0&type=5)**  
    Configure how new data updates the existing data in the data stream.
- **[Incremental Data Load Mode](https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_incremental.htm&release=264.0.0&type=5)**  
    If you want to add new data alongside the old data, use the incremental data load mode. With this mode, the new file supplements the old measurement data.
- **[Use Cases for Incremental Load Mode](https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_increment_use_case.htm&release=264.0.0&type=5)**  
    Refer to the these use cases when using incremental load mode.
- **[Upsert Data Load Mode](https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_upsert.htm&release=264.0.0&type=5)**  
    The upsert data load mode inserts new data by updating main entity keys that exist in previous files. With this mode, two actions are performed: update and insert. Measurement data linked to main entity keys that exist in the previous file is updated, and then new main entity keys are inserted as new rows of data.