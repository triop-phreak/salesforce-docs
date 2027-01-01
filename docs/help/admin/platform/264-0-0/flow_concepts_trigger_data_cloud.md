---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c276095cbbe1d2fbb7d677be646af41ab4465fcd9546e346e42693627d72cb63
title: Trigger Flows with Data 360 Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_trigger_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2db27c2bf0cf1f29a245e45d5c4d0babb64976ebee62d66703ce5ddaeca8976
description: Run a flow automatically when a Data 360 record meets specified conditions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Trigger Flows with Data 360 Data

Run a flow automatically when a Data 360 record meets specified conditions.

Data Cloud-triggered flows start when a qualifying record changes in the object that you select in the Start element. A qualifying record is a new or changed record that meets the flow conditions. The object can be a DMO, a calculated insight object (CIO), or an accelerated external object.

Processes that load or process data can lead to a flow run, but they aren’t the trigger. These processes include data stream refreshes, source connectors, the Ingestion API, data transforms, and calculated insight jobs. A flow runs only when one of these processes produces a qualifying record.

You can use external objects created through Bring Your Own Lake (BYOL) to trigger an action. Accelerate the external objects before you use them in a flow or data action. If you select a DMO, the flow triggers only if you map the DMO as part of a data stream.

## Flow Triggers

  
| Scenario | Can It Start a Flow? | What Actually Triggers the Flow |
| --- | --- | --- |
| New or changed mapped DMO record | Yes | The record meets the start conditions. |
| Manual or scheduled data stream refresh | Sometimes | The refresh starts a flow only if it produces a qualifying new or changed mapped DMO record. The refresh itself isn’t the trigger. |
| Source connector or file ingestion | Sometimes | The data stream maps the source changes into qualifying DMO changes. |
| Ingestion API | Sometimes | The API loads data through a data stream and mapping. The API load produces a qualifying DMO change. |
| Batch data transform | Depends on configuration | The output DMO changes and meets the start conditions. The transform run alone doesn’t start the flow. Make sure to verify the supported output configuration. |
| New or changed CIO output record | Yes | The CIO output record changes and meets the start conditions. |
| Calculated insight job or Publish Now | Sometimes | The job starts a flow only if it produces a qualifying CIO output change. Job completion itself isn’t the trigger. |
| Accelerated BYOL external object | Yes | A qualifying record change is available after acceleration. |
| Non-accelerated BYOL external object | No | No supported trigger path exists. Accelerate the object first. |
| Refresh or re-ingestion that changes no records | No | No qualifying change exists. A successful refresh doesn’t mean that the records changed. |
| Flow activation or DMO mapping after records exist | No | Activating the flow or mapping a DMO doesn’t produce a qualifying change. Existing records don’t start the flow. |
| An update makes a record meet the start conditions | Yes, but only on a qualifying transition | The flow starts only if you select **Only when a record is updated to meet the condition requirements** in the Start element and an update changes a record from not meeting the start conditions to meeting them. Already-qualifying records don't trigger the flow. |

- **[Create a Data Cloud-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_data_cloud.htm&release=264.0.0&type=5)**  
    Create a flow that starts when a qualifying record changes in a Data 360 object.

#### See Also

- [About Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US)
- [Automate Flows in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_orchestrate_a_workflow_in_customer_data_platform.htm&language=en_US)
- [Data Stream Schedule in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&type=5&language=en_US)

## Create a Data Cloud-Triggered Flow

Create a flow that starts when a qualifying record changes in a Data 360 object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d271995e335">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d271995e335 ">To view, save, and activate Data Cloud-triggered flows:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d271995e335 ">
                  <p>Legacy Data Cloud Marketing Admin</p>
                  <p>OR</p>
                  <p>All of these permissions:</p><a name="flow_task_create_data_cloud_triggered_flow__ul_xzf_5jr_kdc"><!-- --></a>
                  <ul id="flow_task_create_data_cloud_triggered_flow__ul_xzf_5jr_kdc">
                    <li>Manage Flow</li>

                    <li>View Setup</li>

                    <li>View All Data</li>

                    <li>Data Cloud User</li>

                    <li>Create, read, update, delete, and View All Records on Data Action Targets,
                      Data Action Target Definitions, Data Actions, Data Action Definitions, Data
                      Action Target Relations</li>

                    <li>Read on Data Model Object, Data Model Field, and Calculated Insights
                      Object</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

The volume of data changes, the complexity of your flow, and your data stream refresh schedule can delay your Data Cloud-triggered flow. To view a data stream's refresh history, go to its record page.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click **New Flow**, and select **Start From Scratch**.
3. Select **Data Cloud-Triggered Flow**, and click **Create**.
4. In the Start element, select the Data Cloud object and the conditions.
5. Save and test the flow.