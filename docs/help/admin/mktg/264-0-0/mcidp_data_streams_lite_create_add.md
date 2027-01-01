---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49b49cda1785b04dc17d7c0aaa117cdafa1a71f1f63ddeb1cb0007fc3ad7cc9f
title: MDP Add Fields to a LiteConnect Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_lite_create_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_lite_create_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7fe6a2f394ea6f33d1db25c1ff0be555de38379a9a28f7fb9904ab7eb3f4098
description: You can add fields that don’t exist in the source data. Define the new fields by either applying code that is based on the existing columns or creating a new value.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Add Fields to a LiteConnect Data Stream

You can add fields that don’t exist in the source data. Define the new fields by either applying code that is based on the existing columns or creating a new value.

1. From the **Import** tab, select **Data Streams List**.
2. Select a LiteConnect data stream and click **Mapping**.
3. To add a column, click **Add Field**.
4. Select the type of field: dimension or measurement. The **Formula Editor** appears.
    
    ![Formula Editor panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_lite_formula.png)
    
    1. Name your new column. (1)
    2. Enter the formula. You can type your formula manually or select one from the available functions or fields.(2)
    3. Functions/Fields — Select a function or field from the list. These types are available (3).
        - Functions – A list of available functions that can be implemented on dimensions, and measurements.
        - Input – A list of all fields from the source file that were uploaded to the data stream.
        - Datorama – A list of available dat fields in the "transformed" file currently being manipulated by a data stream. The values are affected by formula manipulation (like you see in the data preview).
    4. Additional Options – These options are also available (4)
        - **Auto Format Code** – Formats your code into the standard structure.
            
            _Before Auto Format:_
            
            ![show formula before auto format](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_before_af.png)
            
            _After Auto Format_
            
            ![shows formula editor after auto format](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_after_af.png)
        - **Comment Out** — Allows you to mark a comment in the code for the formula. This code is processed, even if it has dimensions or measurements.
        - **Ucomment** — Allows you to remove the comment from the code.
        - **Validate Syntax** — Ensures that your syntax is free of errors.
        - **Evaluate** — Runs the code on manually entered values.
5. Save your work.