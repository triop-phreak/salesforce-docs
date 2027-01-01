---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f585d67bcc9515e8ff69229347ed6c0b0cc62a53bd31c4962bd771f0745254
title: Add a Formula Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17d740862c6a1af1ad422751d00c83f1307a9bf5d76835c5447d2090dcf40516
description: After you create your schema in Data 360, you can add formula fields.
products:
  - Data 360
release: "264"
---
# Add a Formula Field

After you create your schema in Data 360, you can add formula fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

1. Go to the Data Streams tab, and select the data stream.
2. On the data stream Details page, select **New Formula Field**.
3. Enter the formula, and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If you add a formula field after setting up the data stream, perform a full refresh to populate the field for existing records. The formula field is populated automatically for new records.

#### See Also

- [_Salesforce Help_: Create a Formula Field](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&language=en_US)
- [_Salesforce Help_: Formula Expression Use Cases](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_use_cases.htm&type=5&language=en_US)