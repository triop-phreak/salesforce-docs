---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e295d4b961e678bdb1d2bbf29149560daa97ca9dc3514925f3092738373dce4
title: Activate Streaming DMO Data to a High Scale Flow Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activate_streaming_dmo_to_hsf.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activate_streaming_dmo_to_hsf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eda47d3ae8fcb4e7eb9687d54de74de297d648f79a501c4dd010f751ef4fa0cb
description: Send near real-time data model object (DMO) data to a Flow-based destination by creating a streaming DMO activation to a high scale flow (HSF) streaming activation target. Monitor change events on a source object, activate a related DMO, and trigger an activation-triggered flow to reach your destination of choice.
products:
  - Data 360
release: "264"
---
# Activate Streaming DMO Data to a High Scale Flow Target

Send near real-time data model object (DMO) data to a Flow-based destination by creating a streaming DMO activation to a high scale flow (HSF) streaming activation target. Monitor change events on a source object, activate a related DMO, and trigger an activation-triggered flow to reach your destination of choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Developer</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53842e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53842e63 ">To create a streaming DMO activation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53842e63 ">
              <p>One of these permission sets:</p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you create the activation, create an HSF streaming activation target from the Activation Targets tab. See [Create a High Scale Flow Streaming Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_hsf_streaming_activation_target.htm&release=264.0.0&type=5 "Add a High Scale Flow streaming destination so streaming DMO activations can send near real-time data into an activation-triggered flow.").

1. Go to the **Activations** tab, and select **New Activation**.
2. Select **Data Model Object (DMO)**, and then select the **Streaming** option.
3. Select a **Data Space** and a **Source Object**. These selections are required first.
4. In the **Activation Target** dropdown, select the High Scale Flow Streaming activation target.
5. Select the Data Model Object to activate. This is the related DMO that Data 360 joins to the source object through their relationship.
6. (Optional) Select a **Data Graph** to enrich the activation.
7. Select the attributes to activate from the activate-on data model object.
8. (Optional) Add related attributes, a channel, and contact point or activation membership filtering.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note
    
    To select a Contact Point when using a Data Graph, include the Contact Point DMO and map the Data Source and Data Source Object fields, along with standard fields such as EmailAddress, Party, and Id. Without these mappings, Source Priority filtering fails during publishing, and you can’t select the Contact Point.
9. Set a start date and an end date for the activation.
10. Save and activate.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

A marketing manager monitors the account engagement DMO as the source object. When an account’s engagement score changes from 55 to 40, Data 360 detects the change and joins the account engagement record to the related account contact DMO through the account ID. The activation sends the account contact name and account ID to the HSF streaming activation target, which triggers an activation-triggered flow that delivers a personalized nudge to the account’s contacts within a 15-minute SLA.

Review the activity logged in the [audit DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_audit_data_model_object.htm&release=264.0.0&type=5 "Use the streaming audit data model object (DMO) to track and audit the data sent from your real-time streaming activations.") for your HSF streaming activation target.