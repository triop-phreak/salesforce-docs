---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18c94395bfcbc9263ff2fcf4292ba1367c7cb6e81aceb22e2707e90e757c35c5
title: Set up Actionable Relationship Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_actionable_relationship_graph_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_actionable_relationship_graph_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d9a241ac1a93455fbadd3d0f7372605250a8ad7d5c15680840ecb3f0fcfc503
description: With Actionable Relationship Center, your service reps can view customers' relationships in an easy-to-navigate graph.
products:
  - Energy and Utilities
release: "264"
---
# Set up Actionable Relationship Center

With Actionable Relationship Center, your service reps can view customers' relationships in an easy-to-navigate graph.

## Create a Relationship Graph

Create a relationship graph to show how records relate to each other in Agent Console.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60954e92">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60954e92 ">To create a relationship graph</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60954e92 ">Energy &amp; Utilities Arc graph</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then under Feature Settings, click **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. Select the E&U Account Relationships template, then click **Create Graph**.
4. Enter a label and a developer name, then save your changes.

## Add the ARC Component to the Agent Console

Embed the Actionable Relationship Center graph into the accounts page of the Agent Console so that service reps can view the graph from the customer's account.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60954e207">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60954e207 ">To create user profiles and users:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60954e207 ">Energy &amp;
                  Utilities Cloud Features</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Embedding the ARC graph creates a copy of the Account page on your org. To absorb updates in subsequent releases, you must deactivate the copy of the Account page in your org.

1. From the App Launcher, find and select **Accounts**.
2. Click an account record.
3. Click **Setup**, then click **Edit Page**.
4. Select any tab.
5. Click **Add Tab**.
6. Set the Tab Label to Relationships, then click **Done**.
7. Click the Relationships tab that you created.
8. From the Components section, drag the **ARC Relationship Graph** component and drop it in the Relationships tab.
9. In Graph Name enter the name of the graph that you created.
10. Save your changes.
11. To activate your page,
    1. Click **Activation.**
    2. Click **App Default**.
    3. Click **Assign as App Default**, then select **Agent Console**, and click **Next**.
    4. Save your changes.