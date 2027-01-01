---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3ca985bd3867f9f8babaee4d02bdcd4e76ea41ea7a1e1d0d37f4d7fab0c6921
title: Monitor the Event Activity of a Data Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_monitor_event_activity_data_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_event_activity_data_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8747e714d0b7cf1691b3617ec1b3761937033bebdec116785aaab1321c5ec8fd
description: Track key metrics for a data action, such as events identified, processed, published, and failed in the Event Activity dashboard. Get enhanced visibility into your data as it moves through the data action pipeline in near real time. This gives you transparency around the volume of events and data delivery.
products:
  - Data 360
release: "264"
---
# Monitor the Event Activity of a Data Action

Track key metrics for a data action, such as events identified, processed, published, and failed in the Event Activity dashboard. Get enhanced visibility into your data as it moves through the data action pipeline in near real time. This gives you transparency around the volume of events and data delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d208504e61">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208504e61 ">To monitor a data action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208504e61 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Data Actions tab.
2. Select a data action and go to the Event Activity tab.
3. Select the time interval to view events.
    
    - **Events Identified** - The approximate number of events for the changes in the primary object on which the data action is created. For example, 1 million records in a Data Model Object (DMO) are changed.
    - **Events Processed** - The approximate number of events after applying filters set in the data action. For example, 0.5 million records are eligible for action after the filter condition is applied.
    - **Events Published** - The approximate number of change events published to the data action target. For example, 0.4 million records are successfully sent to the target.
    - **Events Failed** - The approximate number of events that failed during processing or publishing. For example, 0.1 million records failed due to various publishing issues and weren’t consumed by the customer.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note
        
        Metrics shown in the dashboard are based on recent data changes and are approximate. The dashboard doesn't reflect changes that occurred in the last few minutes.