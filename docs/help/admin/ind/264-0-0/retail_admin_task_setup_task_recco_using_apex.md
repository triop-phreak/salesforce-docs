---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70c4d546c23ab631527f837aa3fb3be772cd144c50a7df546bb07c4a8a2376e
title: Set Up Einstein Visit Task Recommendations Using Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_task_setup_task_recco_using_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_setup_task_recco_using_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f4f2fb2a759c20230a7aed176664dbf71755f55108c81e75af67bb32d25da1
description: You can use Apex to select a list of visits or visit recommendations that Einstein must provide task recommendations for. You can then create a flow and add the Apex Class as an Action element.
products:
  - Consumer Goods
release: "264"
---
# Set Up Einstein Visit Task Recommendations Using Apex

You can use Apex to select a list of visits or visit recommendations that Einstein must provide task recommendations for. You can then create a flow and add the Apex Class as an Action element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50496e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50496e63 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50496e63 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, create an Apex Class.
2. From Setup, go to Flows and click **New Flow**.
3. Select **Autolaunched** and click **Create**.
4. Create TargetIDs as an input variable.
5. Create output variables as ParentTaskIDs, RecommendedTargetIDs, TaskRecommendationReasons, and TemplateRecordIDs.
6. Drag the **Action** element and select your Apex class as Action.
7. Enter a label and API name for the element, and map the input and output parameters of Apex class to the corresponding parameters of the flow.
8. Connect the **Start** and **Action** element.
9. Save your work.
10. Enter the flow’s label and API name.
11. Save your changes.
12. Click **Activate**

- **[Recommend Tasks Using Apex](https://help.salesforce.com/s/articleView?id=ind.retail_admin_ref_task_recco.htm&release=264.0.0&type=5)**  
    Create an Apex class to select a list of visits or visit recommendations that Einstein must provide task recommendations for.

#### See Also

- [Flow Element: Apex Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_apex_invocable.htm&type=5&language=en_US)