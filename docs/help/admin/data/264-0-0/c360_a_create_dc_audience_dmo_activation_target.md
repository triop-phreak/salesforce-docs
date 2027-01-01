---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cec48e085f1c64c84f25008b93f791059c5b4730af5303d25344db1d819b4a1
title: Create a Data 360 Activation Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_dc_audience_dmo_activation_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_dc_audience_dmo_activation_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 039ebe7e40da16415db296ab25f15b58033801c9a5c51b806f887f421c690b2f
description: Create an activation target in Data 360 to publish segments and batch data model objects (DMO) to the Audience DMO. You can access data from segments and DMOs without a direct connection to an internal or external target system by publishing the data to the Audience DMO.
products:
  - Data 360
release: "264"
---
# Create a Data 360 Activation Target

Create an activation target in Data 360 to publish segments and batch data model objects (DMO) to the Audience DMO. You can access data from segments and DMOs without a direct connection to an internal or external target system by publishing the data to the Audience DMO.

You can then retrieve the data using Query APIs, similar to querying any other DMO. Alternatively you can create an activation-triggered flow to connect to an external API based destination using MuleSoft connectors in Flow or External Services (HTTP Callouts), where the flow reads the activated data from Audience DMO and pushes it to the connectors/APIs configured in activation-triggered flow. For more information, see [Create an Activation-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_activation_triggered_flow.htm&language=en_US&type=5) and to find the supported actions for MuleSoft connectors, see [Third-Party Connectors](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d31691e91">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31691e91 ">To create an activation target</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31691e91 ">
                <p>One of these permission sets: </p><a name="c360_a_create_dc_audience_dmo_activation_target__ul_rgj_bx4_gfc"><!-- --></a>
                <ul id="c360_a_create_dc_audience_dmo_activation_target__ul_rgj_bx4_gfc">
                  <li>Data Cloud Architect</li>

                  <li>Data Cloud Activation Manager</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. On the Activation Targets tab, click **New**.
2. Select Data 360, and click **Next**.
3. Enter a unique, easily recognizable name.
4. Enter a short description and select a data space.
5. Click **Save**.

Your Data 360 activation target is created.

#### See Also

- [_Salesforce Help_: Audience Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_audience_data_model_object.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Data Cloud Activation for a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_cloud_activation.htm&type=5&language=en_US)