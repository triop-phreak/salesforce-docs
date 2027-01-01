---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fa0f5ec366292e7c8a86b420a029ee1a35e910f429a1314b826a48a58164838
title: Create a Cross-Object Graph for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_define_cross_object_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_define_cross_object_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5195719631dfd56e78f10c4252b5aaf760767a945f7bd40a2ef94d69ac39c64
description: A cross-object graph represents a set of objects and the relationship between the objects. In Account Summarization, the Account object is the root node in the graph. The Account Summarization graph template references the objects related to the provider's account. You can configure graphs for different profiles by customizing the related objects and fields. You can also create a graph from scratch.
products:
  - Life Sciences
release: "264"
---
# Create a Cross-Object Graph for Account Summarization

A cross-object graph represents a set of objects and the relationship between the objects. In Account Summarization, the Account object is the root node in the graph. The Account Summarization graph template references the objects related to the provider's account. You can configure graphs for different profiles by customizing the related objects and fields. You can also create a graph from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193231e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193231e60 ">To create cross-objects graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193231e60 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you enable cross-objects field history.

1. From Setup, in the Quick Find box, enter and select **Cross-Object Field History Graphs**.
2. In Feature Settings, select **Cross-Object Field History Graphs**.
3. Click **New Graph**.
4. To use the predefined template, select **Account Summarization**, and then click **Create Graph**.
    
    You can also create a graph from scratch.
5. In Graph Properties, enter a label for the graph.
    
    The developer name is automatically populated. Make note of graph's developer name for related tasks, such as assigning the graph to the org or to a profile.
6. Customize the template as needed.
7. Save your changes.

Next, assign the graph to a profile or to the org.

#### See Also

- [Create a Cross-Object Field History Graph](https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_create_graph.htm&type=5&language=en_US)