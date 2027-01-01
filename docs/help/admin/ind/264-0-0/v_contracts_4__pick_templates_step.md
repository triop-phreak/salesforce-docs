---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9fdc4250ec19d5ccbfdf9c4909eaca4ed59b5e8071fec35d337a2bf610736c9
title: 4. Pick Templates step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_4__pick_templates_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_4__pick_templates_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93119cb1a300fd8cb683c6342ae50def1a231558c8ac62810a3bd1b04d201753
description: The Vlocity Omnistudio Data Mapper displays all the extracted templates in the selectable template. The Selectable step is associated with the Templates.html template. See the HTML and JSON code in Script Configuration in the "Custom HTML Templates" and "Custom JavaScript" sections.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# 4\. Pick Templates step

The Vlocity Omnistudio Data Mapper displays all the extracted templates in the selectable template. The Selectable step is associated with the Templates.html template. See the HTML and JSON code in Script Configuration in the "Custom HTML Templates" and "Custom JavaScript" sections.

The HTML captures the selected template and calls "onSelectItem(control, p, $index, this)." The onSelectItem method is defined in MP angular Library and you can override it in the Custom JavaScript section.

The onSelectItem function captures the following information from the template:

```
"DocumentTemplate": [{
  "Name": "New Template",
  "Id": "a211C000002j62eQAA",
  "VersionNumber": 1,
  "TemplateType": "Vlocity Web Template",
  "$$hashKey": "object:114",
  "vlcSelected": true
 }]
```