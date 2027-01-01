---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eba5da4179808cc40c6da9b7e8f6a6c4b94b8bff90267f7291420927fc41384
title: Create an API Activation in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_api_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_api_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d850b0861527c09dfe194c2df7a462773db01aec91f013319116a50d1574ba8
description: API activation expands where and how you can initiate activations. API activation gives you the flexibility to use a Data 360 activation from Flow by using an API call.
products:
  - Data 360
release: "264"
---
# Create an API Activation in Data 360

API activation expands where and how you can initiate activations. API activation gives you the flexibility to use a Data 360 activation from Flow by using an API call.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d117360e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117360e69 ">To create an API activation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117360e69 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Activations tab, click **New**.
2. Select the **API Activation**, and click **Next**.
3. Select a data space.
4. For the ID Membership, select Individual or Unified Individual data model object (DMO). You must use a segment with the same DMO when you use this API activation in Flow.
5. Select an activation target.
6. For Activation Membership, select either the Individual or Unified Individual data model object (DMO). The DMOs listed are based on the ID Membership you selected.
7. Click **Continue**.
8. Configure the remaining activation steps depending on your selected activation target. See the respective activation target help in [Activation for Data 360 Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_targets.htm&type=5&language=en_US).
9. Save the activation. An API activation runs every 24 hours.
    
    Use this API activation in a segment-triggered flow or an activation-triggered flow in Flow Builder and add the Send to Data 360 Activation action.

An API can be linked to one active flow. You can delete an activation only when the flow is in the Draft or Completed state. You can’t delete an activation if the flow is in Activated or Scheduled (for recurring flows) state.

#### See Also

- [_Salesforce Help_: Activation Type and Target Compatibility](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_schedule_activation_target_compatibility.htm&language=en_US)
- [_Salesforce Help_: Create a Segment-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_segment_triggered.htm&language=en_US)
- [_Salesforce Help_: Automate Data Delivery with Activation-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_activation_triggered_flow.htm&language=en_US)