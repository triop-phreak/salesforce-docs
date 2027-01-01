---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a60daf55f501be37ac69bf6836d907e737aafa3751ff10fd4f28b22c087af6fc
title: Activation Record Home in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activations_publish_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activations_publish_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 372ea4435ff7c3262281f04a51e4036a387e1673cc044d7a6b74022465a98777
description: Activation record home in Data 360 shows activation outcomes in one place. The activation record home includes activation details, linked activation-triggered flows, and activation history. From this page, you can validate configuration, open related flows, and monitor publish results.
products:
  - Data 360
release: "264"
---
# Activation Record Home in Data 360

Activation record home in Data 360 shows activation outcomes in one place. The activation record home includes activation details, linked activation-triggered flows, and activation history. From this page, you can validate configuration, open related flows, and monitor publish results.

Open an activation from the Activations tab, containing these sections:

## Activation Details

The Details section shows the activation configuration and current state. Use it to verify key metadata, such as:

- Activation Data Space
- Activation Target
- Segment
- Data Model Object
- Activation Status
- Activation Refresh Type
- Last Publish Status
- Description
- Created By and Last Modified By

These fields help confirm that the activation is configured as expected and provide quick context when troubleshooting.

## Associated Flows

The Associated Flows section shows activation-triggered flows linked to the activation. Use this section to quickly identify flows that run from the activation and access them directly.

Click a flow name to open the corresponding flow record. From the flow record, you can configure, monitor, or troubleshoot the activation-triggered flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Associated Flows section shows only activation-triggered flows that you have permission to view. The section is hidden if there are no linked activation-triggered flows or if you don’t have access to any linked flows.

## Activation History

See the activation history to know when and how segments/DMOs were published.

For segments/DMOs published to a Marketing Cloud Engagement activation target, additional columns appear in the activation history to provide more details. View the same publish history details in a segment/DMO record.

General Activation History

 
| Header | Description |
| --- | --- |
| Segment/DMO | Number of profiles in your segment/DMO |
| Activation | Number of profiles sent to your activation target |
| Last Publish Completed | Most recent date and time when your segment was published; value is blank for unpublished segments |
| Publish Type | How a segment/DMO was published |
| Publish Status | Status of a segment/DMO |

Marketing Cloud Engagement Activation History

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102232e166">Header</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102232e169">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Segment/DMO</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">Number of profiles in your segment/DMO</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Activation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">Number of profiles sent to your activation target</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Accepted</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">Number of profiles accepted by Marketing Cloud Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Rejected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">Number of profiles rejected by Marketing Cloud Engagement and the reasons why
              they were rejected</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Target Profiles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">Number of active profiles in the Marketing Cloud Engagement data
              extension</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Last Publish Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">Most recent date and time when your segment/DMO was published; value is blank
              for unpublished segments/DMOs</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Publish Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">How a segment/DMO was published through full or incremental refresh. Full
              refresh updates all the records in the segment. Incremental refresh updates only the
              changed records from the last refresh</td>

          </tr>
          <tr class="">
            <td data-label="Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e166 ">Publish Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102232e169 ">
              <p>Status of a segment/DMO</p>
              <ul>
                <li>Success: Segment/DMO published to Marketing Cloud Engagement</li>

                <li>Segment/DMO Error: Failed to run the segment/DMO</li>

                <li>Activation Error: Failed to generate the activation payload to the target</li>

                <li>Queued: Waiting to process with the Marketing Cloud API</li>

                <li>Partner Processing: The API is being processed before storing data in the data
                  extension</li>

                <li>Partner Error: Failed to store data in the data extension</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Create a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&release=264.0.0&type=5 "Create a standard segment based on a data model object and then publish the segment to activation targets.")
- [_Salesforce Help_: Publish a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_segment.htm&release=264.0.0&type=5 "After defining your segment in Data 360, you can publish it to your activation targets whenever you want or based on a schedule when the segment was created. The standard publish schedule is 12 or 24 hours. You can also change the segment schedule by editing its properties. When you’ve reached the segment publish concurrency limit, Data 360 defers the publish of other segments. This deferral continues until the number of simultaneously running segments falls below the limit. This means that a segment scheduled at a specific time sometimes doesn’t start publishing at its scheduled time.")
- [_Salesforce Help_: Segment Types and Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_types_statuses.htm&release=264.0.0&type=5 "Learn more about the values provided about each segment. View details in the Segments section of Data 360, or in Publish History for a specific segment. Depending on how you create the segment, the type can be UI (created via the Segment Builder) or DBT (created via the API).")