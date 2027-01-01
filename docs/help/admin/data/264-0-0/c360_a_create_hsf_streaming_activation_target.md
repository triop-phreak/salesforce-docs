---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7482916da9a9240f025df12c81e7f5f1fe56c6efb9ce1e0e8cc05d6cf08b22a
title: Create a High Scale Flow Streaming Activation Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_hsf_streaming_activation_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_hsf_streaming_activation_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 462be24c4ce69d98c84cc6750faf38e7d084160c34eb27040a621fdc22f44693
description: Add a High Scale Flow streaming destination so streaming DMO activations can send near real-time data into an activation-triggered flow.
products:
  - Data 360
release: "264"
---
# Create a High Scale Flow Streaming Activation Target

Add a High Scale Flow streaming destination so streaming DMO activations can send near real-time data into an activation-triggered flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d189544e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189544e75 ">To create an activation target</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189544e75 ">
              <p>One of these permission sets:</p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Streaming DMO activation can send data to a High Scale Flow streaming activation target. Use the High Scale Flow target when you want an activation-triggered flow to run after a streaming change.

After creating the target, you select it on a streaming DMO activation. On that activation you can add related attributes and apply contact point and activation membership filters. Contact point selection is optional. Streaming activations to this target write activity to an audit data model object, similar to conversion API streaming activations. If you use a Data Graph for contact point selection, you must map the Data Source and Data Source Object fields on the Contact Point DMO. If you leave these fields unmapped, you can’t select the Contact Point.

1. In Data 360, go to the Activation Targets tab and click **New**.
2. Select **High Scale Flow Streaming**, and click **Next**.
3. Enter a unique activation target name and an optional description.
4. Click **Save**.

The target appears as a destination when you create a streaming DMO activation.

Create a [streaming DMO activation](https://help.salesforce.com/s/articleView?id=data.c360_a_activate_streaming_dmo_to_hsf.htm&release=264.0.0&type=5 "Send near real-time data model object (DMO) data to a Flow-based destination by creating a streaming DMO activation to a high scale flow (HSF) streaming activation target. Monitor change events on a source object, activate a related DMO, and trigger an activation-triggered flow to reach your destination of choice.") and select this target. You can edit, delete, and copy activations that use this target.

#### See Also

- [_Salesforce Help_: Activate Streaming DMO Data to a High Scale Flow Target](https://help.salesforce.com/s/articleView?id=data.c360_a_activate_streaming_dmo_to_hsf.htm&release=264.0.0&type=5 "Send near real-time data model object (DMO) data to a Flow-based destination by creating a streaming DMO activation to a high scale flow (HSF) streaming activation target. Monitor change events on a source object, activate a related DMO, and trigger an activation-triggered flow to reach your destination of choice.")