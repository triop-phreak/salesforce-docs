---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bafbbb4c1157f85060ec2ba6c5e7a0277dcd1b14ec14520a65e68d2c0231c2a
title: Map Related Fields by Using Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_map_related_fields_using_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_map_related_fields_using_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8124ddbc684f55688c69307c7f8db74b44415b2db82352895bf6d670d78c168b
description: Use Einstein generative AI to simplify the tedious task of manually mapping fields when you configure a writeback node.
products:
  - Cross Cloud
release: "264"
---
# Map Related Fields by Using Einstein

Use Einstein generative AI to simplify the tedious task of manually mapping fields when you configure a writeback node.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

To generate field mapping suggestions using Einstein, you must [enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US)

When you have a large number of fields to be mapped from the source node to the target object, you can use Einstein to generate up to 200 field mapping suggestions.

![Writeback configuration section with Generate Field Mapping button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_writeback_einstein_example.png)

1. In the Field Mapping section, click **Generate Field Mapping**.
    
    ![Einstein Generated Field Mapping modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_einstein_generated_field_mapping.png)
    
    Based on the source node fields, Einstein provides suggestions on the target field names, with a score assigned to each suggestion.
2. Review, accept, or reject the field mapping suggestions based on the Einstein score before you add them to the target object.
3. Save the field mapping.

#### See Also

- [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)