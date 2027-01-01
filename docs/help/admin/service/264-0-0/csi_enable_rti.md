---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 823055bd9eecc725b455773de41e5c2c1ec0efb7e61eb31544e6d2e56ab5adf0
title: Turn On Real-Time Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_enable_rti.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_enable_rti.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d89bb9b3a43877c48222598edc7b44a6e43bb42c4a5e156f8f57ecd6c8a46ad
description: Set up real-time sentiment insights for your cases and take effective action to help your customers.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Turn On Real-Time Insights

Set up real-time sentiment insights for your cases and take effective action to help your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with Data 360 enabled, and the Customer Experience Intelligence and Einstein GPT Copilot, Service Planner add-ons</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2415e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2415e69 ">To turn on real-time insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2415e69 ">
              <p>Agentforce Default Admin</p>
              <p>AND</p>
              <p>Data Cloud
                Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Planner Builder</p>
            </td>

          </tr>
        </tbody>
      </table>

To see the option to turn on real-time insights, make sure you have [turned on Service Assistant](https://help.salesforce.com/s/articleView?id=service.csi_rti_widget.htm&release=264.0.0&type=5 "Configure your org so the Service Assistant widget is available for Cases, Messaging, and Voice.") in your org.

1. From Setup, use Quick Find to go to **Real-Time Insights**.
2. Turn on insights for the channel you want to generate insights for.
3. Enter a time interval and/or message count for when real-time insights are automatically generated. Every time sentiment insights are generated, the system analyzes the entire case data at that point. This can take a few seconds.
    
    For Case insights, if you set a time interval, insights are recalculated whenever the interval threshold is reached and available at the case record level.
    
    If you set a message count, each case update increments the count and insights are recalculated when the threshold is reached.
    
    If you configure both time and message count, insights are recalculated based on whichever threshold is reached first.
    
    For Chat and Voice insights, sentiment refreshes when any of these conditions is met, whichever occurs first - 5 new messages since the last calculated sentiment, 10 minutes have elapsed since the first message following the last calculated sentiment, or the sum of character counts across all messages (both rep and customer) since the last calculated sentiment is ≥ 500 characters.
4. Save your changes.