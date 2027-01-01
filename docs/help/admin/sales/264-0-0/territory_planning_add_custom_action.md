---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cf429e6dadd2f665cc1c04741b5554da32d6b9ff084b296635eca15dc6e8da5
title: Set Up and Run a Custom Action in Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_add_custom_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_add_custom_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4761db30c82d5a4b37ee94e3c8dc415057dfc8e619a5cca07923dcc993eda484
description: A Maps custom setting turns custom actions on. The action opens a flow or Lightning component and passes the alignment ID and the IDs of areas in focus.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up and Run a Custom Action in Territory Planning

A Maps custom setting turns custom actions on. The action opens a flow or Lightning component and passes the alignment ID and the IDs of areas in focus.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Sales Planning add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d58019e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58019e67 ">To run a custom action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58019e67 ">
              <p>Access to the flow or Lightning component
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access to <code>maps__TPCustomAction__c</code>. Territory Planning permission
                sets include access to that object.</p>
            </td>

          </tr>
        </tbody>
      </table>

Create the flow or Lightning component before you add the action. Customize the flow or component to accept these values.

- `alignmentId`: The ID of the open alignment, as text.
- `areaIds`: The IDs of every area in focus, including parent areas and unassigned areas.

Custom actions are available after you add the Maps custom setting. You add each action on the Salesforce Maps configuration page. Your planners run a saved action from an open alignment.

Turn On Custom Actions

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to **Maps Settings**, click **Manage**.
3. Click **New**.
4. For **Name**, enter TP\_CustomActions. For **Value**, enter true.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)
    
    Important The name and value are case-sensitive.
5. Save your changes.

Add a Custom Action

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Next to Salesforce Maps, click **Configure**.
3. In the Territory Planning section, click the **Custom Actions** tab.
4. Click **Add**.
5. Enter a name.
6. For **Component Type**, select **Lightning Component** or **Flow**.
    
    A Lightning component can be a Lightning web component or an Aura component.
7. Select the component or flow.
8. To open the component without the header and footer that Territory Planning adds, select **Hide custom action header and footer**.
9. Save your changes.

Add a Close Control

1. If you hide the header and footer, add a close control to the Aura component.
    
    To close the window, add this attribute.
    
    ```
    <aura:attribute name="TPCloseAction" type="Aura.action" access="global"/>
    ```
    
    Call the action from the component's JavaScript controller. The window closes.
    
    ```
    const TPCloseAction = component.get("v.TPCloseAction");
    $A.enqueueAction(TPCloseAction);
    ```
    
    To close the window and refresh the alignment, add this attribute.
    
    ```
    <aura:attribute name="TPCloseAndRefreshAction" type="Aura.action" access="global"/>
    ```
    
    Call the action from the component's JavaScript controller. The window closes, and the alignment refreshes.
    
    ```
    const TPCloseAndRefreshAction = component.get("v.TPCloseAndRefreshAction");
    $A.enqueueAction(TPCloseAndRefreshAction);
    ```

Run a Custom Action

1. Open an alignment.
2. On the toolbar, click the custom action.
    
    The first action, in name order, appears as a button. Select the other actions from the drawer.
3. If the action changes alignment data, reset the focus to see those changes.