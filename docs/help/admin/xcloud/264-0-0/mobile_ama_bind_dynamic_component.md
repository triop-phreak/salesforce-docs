---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9ef19211e95556433450b7133adf09c15cecb9da043474f005860e84852e511
title: Bind a Dynamic Component to Repeat Across Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_bind_dynamic_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_bind_dynamic_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cdab37d6384be6688b28eaa7b6b4149134e55b3c1e3719eecee47dbf3d2a607
description: Use a dynamic component, such as a list, row, or carousel, to repeat its content across every record in a data source instead of showing only the first record.
release: "264"
---
# Bind a Dynamic Component to Repeat Across Records

Use a dynamic component, such as a list, row, or carousel, to repeat its content across every record in a data source instead of showing only the first record.

Add a data source to the screen before you bind components on it.

1. Add a dynamic component to the screen, and then select it.
2. In the data binding settings, select the data source to repeat across, such as Active opportunities, and then select **Apply**.
3. Add a single component (for example, Text) to a dynamic component to add content. Then, select the single component you want to bind to data.
4. In the expression builder, bind the component to a field.
5. Save your changes.
    
    Each row in the dynamic component shows the field from a different record in the source. For example, a source of six records produces six rows.