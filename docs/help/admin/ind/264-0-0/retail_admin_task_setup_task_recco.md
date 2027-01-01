---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5371ae1a45878f92942b94277399850d4ce88d77baf81c7dc33af56ba8042c7a
title: Create a Flow to Run Your Task Recommendation Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_task_setup_task_recco.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_setup_task_recco.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 836294cc2b58539af8cbe80910cd00036a2c9ca6403732ad291e5e5b7b9f6d3d
description: Create a flow to use as a strategy for Einstein Visit Task Recommendations. If sales managers and field reps have varied requirements for activity recommendations, you can create multiple flows. Sales managers and field reps can select the strategy that fits their requirements.
products:
  - Consumer Goods
release: "264"
---
# Create a Flow to Run Your Task Recommendation Strategy

Create a flow to use as a strategy for Einstein Visit Task Recommendations. If sales managers and field reps have varied requirements for activity recommendations, you can create multiple flows. Sales managers and field reps can select the strategy that fits their requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21996e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21996e64 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21996e64 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note This method is not scalable for business use case. We recommend that you use Apex class for task recommendations.

1. From Setup, in the Quick Find box, enter **Flows**, and then select **Flows**.
2. Click **New Flow**.
3. Select **Autolaunched**, and click **Create**.
4. Design your flow according to your task recommendation strategy. To learn how to do that, you can review the provided Task Recommendation -Sample Flow
5. Connect the **Start** and **Screen elements**.
6. Save your work.
7. Enter the flow’s label and API name.
8. Save your changes.
9. Click **Activate**.

- **[Understand the Sample Task Recommendation Flow](https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_task_recco_flow.htm&release=264.0.0&type=5)**  
    How does a task-recommendation flow work? This sample demonstrates how to bolster your business goals with task recommendations.

#### See Also

- [Get Task Recommendations](https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_get_task_recco.htm&type=5&language=en_US)
- [Set Up Einstein Visit Task Recommendations Using Apex](https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_setup_task_recco_using_apex.htm&type=5&language=en_US)