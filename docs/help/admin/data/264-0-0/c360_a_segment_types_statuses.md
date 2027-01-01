---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29c229b07160870c25e77b21615840b2938bac6f05354fe7fa6853f40b468e3a
title: Segment Types and Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segment_types_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segment_types_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75f0fa125541c6c898d4a28e0cea1c6ce95fe1a3ddafdebca20fe76a3198318f
description: Learn more about the values provided about each segment. View details in the Segments section of Data 360, or in Publish History for a specific segment. Depending on how you create the segment, the type can be UI (created via the Segment Builder) or DBT (created via the API).
products:
  - Data 360
release: "264"
---
# Segment Types and Statuses

Learn more about the values provided about each segment. View details in the Segments section of Data 360, or in Publish History for a specific segment. Depending on how you create the segment, the type can be UI (created via the Segment Builder) or DBT (created via the API).

## Segment Status

The Segment Status field provides details about your segment. If you don’t get an updated status and population count after saving the segment or after a couple of minutes, click the dropdown menu and select **Update Status**.

 
| Segment Status | Definition |
| --- | --- |
| Active | Segment created and all segment functionality available |
| Processing | Publishing segment in progress |
| Recounting | Recounting the segment population in progress |
| Error | Segment is active but can’t be manually published |
| Inactive | Segment can only be deleted |

## Publish Status

The Publish Status field provides details on the segment’s publishing status to the activation target.

 
| Publish Status | Definition |
| --- | --- |
| Success | Segment published successfully to the activation target |
| Error | Segment failed to publish, contact Salesforce Customer Support for help |
| Skipped | Publishing the segment is temporarily delayed for 30 minutes due to the maximum number of segments publishing simultaneously |
| Publishing | Publishing segment in progress, segment data from last publish is available until publishing is complete |
| Blank (No Status) | Segment was created but not published |
| Deferred | Segment publish time is pushed out due to exceeding the maximum number of simultaneous publishes |

## Publish Schedule

The Publish Schedule determines when and how often your segment publishes to an activation target.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Make sure all segments with a preset publish schedule also have an activation. Segments require a publish schedule and an activation to be sent to an activation target.

 
| Publish Schedule | Definition |
| --- | --- |
| Don’t refresh | Segment not published to activation targets |
| 1 hour | Segment published every hour (Marketing Cloud Engagement and file storage targets) |
| 4 hours | Segment published every 4 hours (Marketing Cloud Engagement and file storage targets) |
| 12 hours | Segment published every 12 hours |
| 24 hours | Segment published every 24 hours |

## Next Publish Date Time

The Next Publish Date Time for a segment is an estimate and can change depending upon concurrency limits and how many segments are in progress for publishing. A manual segment publish takes priority over a scheduled publish.

## Publish Type

Segments are either published on a schedule using the Publish Schedule or manually by clicking Publish Now for a segment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186715e270">Publish Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186715e273">Definition </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Publish Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d186715e270 ">Scheduled</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d186715e273 ">
              <ul>
                <li>Segment was published using a standard schedule of every 12 or 24 hours</li>

                <li>Segment was published using a rapid segment schedule of every 1 or 4 hours (Marketing
                  Cloud Engagement only)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Publish Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d186715e270 ">Manual</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d186715e273 ">Segment was published on demand by clicking Publish Now for the segment </td>

          </tr>
        </tbody>
      </table>

## Platform

The Platform column provides details about the activation target where the segment was published.

 
| Platform | Definition |
| --- | --- |
| CC | Segment published to a B2C Commerce activation target |
| Ecosystem | Segment published to an External Activation Platform activation target |
| Marketing Cloud Personalization | Segment published to a Marketing Cloud Personalization (formerly Interaction Studio) activation target |
| Loyalty | Segment published to a Data 360 activation target |
| SFMC | Segment published to a Marketing Cloud Engagement activation target |
| S3 | Segment published to a Cloud File Storage (Amazon S3) activation target |

#### See Also

- [_Salesforce Help_: Review Publish History of Your Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_activations_publish_history.htm&release=264.0.0&type=5 "Activation record home in Data 360 shows activation outcomes in one place. The activation record home includes activation details, linked activation-triggered flows, and activation history. From this page, you can validate configuration, open related flows, and monitor publish results.")
- [_Salesforce Help_: Create Activation for a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_add_activation_target.htm&release=264.0.0&type=5 "After you create a segment in Data 360, you can publish it to an activation target.")
- [_Salesforce Help_: Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&release=264.0.0&type=5 "Guidelines define best practice recommendations to optimize your adoption of Data 360 for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Since Data 360 is built to scale, some limits can be adjusted to meet your business needs. Work with your account executive to find a solution that meets your goals.")