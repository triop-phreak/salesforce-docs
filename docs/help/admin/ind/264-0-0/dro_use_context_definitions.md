---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fb0f4743256310488992043a6a5b2dbb4bab471325329f2db72ac3c51a8d0ec
title: Turn On Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_use_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_use_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc6b764b63988b06827269ec90bba63f36b8469a02ba378d819685cb3dcdaf50
description: Context definitions ensure efficient data access at every step of the orchestration process. A context definition includes a structure that defines the nodes, its attributes, and context tags.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Context Definitions

Context definitions ensure efficient data access at every step of the orchestration process. A context definition includes a structure that defines the nodes, its attributes, and context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48482e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48482e38 ">To create and view context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48482e38 ">
              <p style="margin-bottom:0;">DRO Admin User permission set</p>
            </td>

          </tr>

        </tbody>
      </table>

In order to view context definitions on your org:

- Enable the Salesforce Dynamic Revenue Orchestrator (DRO) admin user licenses.
- Enable the Context Service platform license, Context Service Access.
- Turn on Context Definitions.

To turn on context definitions:

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Service Settings**.
2. To load the predefined context definitions, turn on the toggle next to Context Definitions.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important The Salesforce DRO solution comes with its own predefined context definitions that are used to map sales transactions to objects and Order. However, if you want to customize parts of this context definition for reuse, extend or clone it and make modifications.

All the context definitions, predefined or created by you, can be viewed on the Context Definitions page. To view the Context Definitions page, from Setup, in the Quick Find box, enter Context Service, then select **Context Definitions**.

#### See Also

- [Trailhead:: Context Service Basics](https://trailhead.salesforce.com/content/learn/modules/context-service-basics)
- [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US)