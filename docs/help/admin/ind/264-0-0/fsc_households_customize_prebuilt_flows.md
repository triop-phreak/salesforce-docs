---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c99f7d6120e19e9067b2f5184571de9cc60cdaa2376ed0f279dcd56a64f7e1a9
title: Customize Prebuilt Flows for Household Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_customize_prebuilt_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_customize_prebuilt_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75537433cdb351464a0e882b56314a9be4ba315f2d26bf8de5c65953d6a70483
description: Customize standard and managed package flows to align your household relationship management processes with your specific business rules. Customize the prebuilt flows, modify their screens or fields in Flow Builder, and link the updated flow to the relevant action on the Actionable Relationship Center (ARC) graph.
products:
  - Financial Services
release: "264"
---
# Customize Prebuilt Flows for Household Management

Customize standard and managed package flows to align your household relationship management processes with your specific business rules. Customize the prebuilt flows, modify their screens or fields in Flow Builder, and link the updated flow to the relevant action on the Actionable Relationship Center (ARC) graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d58849e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58849e68 ">To customize and run prebuilt flows: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58849e68 ">
              <p>Manage Household Configurations</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

- Make sure that the flow user has [read and edit access to objects and the fields](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US) that the flow is referring to.
- [Provide users the Run Flows permission to take action on a task that includes a flow](https://help.salesforce.com/s/articleView?id=service.wcc_setup_add_run_flows_perms.htm&language=en_US).

## Customize Prebuilt Flows for Household Management on Standard Data Model

Clone and customize the standard flows to suit your business needs, or use them as is. By default, these flows are linked to the household relationship management actions on the prebuilt ARC graph, Household Management Graph.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select the flow that you want to clone. For example, Add Member to Household.
    
    For a complete list of prebuilt flows and their corresponding ARC graph actions, see [Prebuilt household management flows for Standard data model](https://help.salesforce.com/s/articleView?id=ind.fsc_households_standard_flows.htm&language=en_US).
3. Click **Save As New Flow**.
4. Enter the flow label, API name, and description.
5. Customize the flow according to your business requirements.
6. Save the changes.
7. Update the ARC graph action corresponding to the customized flow by using the new flow label and API name.
    1. From Setup, in the Quick Find box, search and select **Actionable Relationship Center**.
    2. From the action menu of the Household Management Graph, click **Edit**.
    3. Click the node relevant to the customized flow. For example, if you’ve customized the Add Member to Household flow, then the relevant node is Members.
    4. Click the **Actions** tab.
    5. To update the action, click **Edit** next to the action. For example, to update the flow label and API name for the Add Member action, click the corresponding Edit action.
    6. Select the flow name that you customized earlier, and click **Done**.
    7. Save the ARC graph changes.
    8. Repeat steps b through g for each action with an updated flow.
8. If you plan to create an ARC graph by using the template instead of editing the Household Management Graph, follow these steps:
    1. From Setup, in the Quick Find box, search and select **Actionable Relationship Center**.
    2. Click **New Relationship Graph**.
    3. Select **Household Management Graph**, and **Create Graph**.
    4. Click a node, and select the **Actions** tab.
    5. Edit each action, and select the relevant flow.
    6. To save the changes, click **Done**.
    7. Repeat steps d through f for all actions related to each node on the graph.
    8. Save the graph changes.

## Customize Prebuilt Flows for Household Management on Managed Package Data Model

Customize the managed package flows to suit your business needs, or use them as is. By default, these flows are linked to the household relationship management actions on the prebuilt ARC graph, Household Management Graph for Managed Package.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select the flow that you want to customize. For example, Add Member to Household (Managed Package).
    
    For a complete list of prebuilt flows and their corresponding ARC graph actions, see [Household Management Flows for Managed Package Data Model](https://help.salesforce.com/s/articleView?id=ind.fsc_households_managed_package_flows.htm&language=en_US).
3. Deactivate the flow.
4. Click **Save As New Version**.
5. Customize the flow according to your business requirements.
6. Save the changes, and activate the flow.