---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd52d18dae6d23d9130edcbd051e4df7b63d4e8fee7a7fd46fdd410fa6111c75
title: Considerations for Data Translation of Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_data_translations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_data_translations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26124e94144d498539e4d3a02ccced500a0cbf65299d8712d20fdc8160a931f0
description: Here are some things to keep in mind when you translate object data.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Data Translation of Objects

Here are some things to keep in mind when you translate object data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Administrators who implement their own screens by using Scheduler APIs and custom SOQLs can translate data of objects. Out-of-the-box screens aren’t supported.
- Data translation is supported for these objects and fields:
    
    - Name and Description fields for service resource, service territory, and work type group.
    - Custom fields defined on the object service resource, service territory, and work type group that are of type Text, Text Area, Text Area (Long), Text Area (Rich), and URL.
    
    The Address field appears in the org’s default language and can’t be translated.