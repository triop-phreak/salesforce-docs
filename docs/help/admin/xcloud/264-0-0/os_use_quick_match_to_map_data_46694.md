---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c424b26b20e5beca86f039ed5813b928f64966ebe5d5c4b4d2ebdb053aa81561
title: Use Quick Match to Map Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_quick_match_to_map_data_46694.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_quick_match_to_map_data_46694.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b4d0c537edc594709cb508d0428b665562594d191028b087171f1ad0cc3ab1a
description: Quick Match is an easy way to map input and output data in an Omnistudio Data Mapper Transform.
products:
  - Omnistudio
release: "264"
---
# Use Quick Match to Map Data

Quick Match is an easy way to map input and output data in an Omnistudio Data Mapper Transform.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Some transforms are too complex for Quick Match. See [Transforming Lists with Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_list_input_for_dataraptors_47431.htm&release=264.0.0&type=5 "Data Mappers can perform list transformations. For mapping input to output, Data Mappers require a list input in which every value is paired with a key.").

1. Expand the Input JSON pane and paste the input data structure into it.
2. Expand the Expected JSON Output pane and paste the desired output structure into it.
3. To quickly match an input field to an output data path, click **Quick Match**, and use one of these options:
    - Drag and drop: This option is available only if you’re using the designer on a managed package. Drag the source sObject field from the input field to the output field, or vice versa. For an output that has no source sObject input field, drag the output mapping from the output field to the Matched Mappings column.
    - Pair: Manually select an input field and an output field, and click **Pair**.
    - Auto Match: Click **Auto Match**. Fields with matching names are matched automatically.
4. Save your changes. The Quick Match page closes and the Transforms tab shows the individual mappings.
5. Verify the structure in the Current JSON Output pane. Make sure it matches the structure in the Expected JSON Output pane.