---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43d776610d5cb53793269759834d609133b2db4c9a7e8ac2b263b62dcb48d6db
title: About Integrating Personalization with Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_marketing_cloud_journey_builder_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_marketing_cloud_journey_builder_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 399db1865b29e3d4eb40b066de183e2b7db14b125ff7d3610fc5f72d903fc4d3
description: Learn about the integration between Marketing Cloud Personalization and Journey Builder.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# About Integrating Personalization with Journey Builder

Learn about the integration between Marketing Cloud Personalization and Journey Builder.

## Integration Overview

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80903e41">
              <p style="margin-bottom:0;">
                <strong>Integration Feature</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80903e50">
              <p style="margin-bottom:0;">
                <strong>Description</strong>
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d80903e41 ">
              <p style="margin-bottom:0;">Direction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80903e50 ">
              <p style="margin-bottom:0;">To and from Journey Builder</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d80903e41 ">Integration Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80903e50 ">Real-time API</td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d80903e41 ">Data Synchronization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80903e50 ">Real time</td>

          </tr>
        </tbody>
      </table>

## How Integration Works

- Add a Personalization Activity to a Journey Builder journey, then use it to personalize the experience your users have with your website or mobile app based on recent journey interactions.
- Journey Builder passes actions, identifiers, and attributes you configure back to Personalization for identity merging, segmentation and targeting, and personalization.

For more information, see [Export a Segment to Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_journey_builder.htm&release=264.0.0&type=5 "The Personalization system constantly gathers data about your users, your catalog, and other systems through channel events, API events, and data feeds to update segments in real time. Use segments to add users to journeys in Journey Builder within moments of the data changing as they join segments. Complete the following steps to export a segment to Journey Builder.").

## Example Integrations

The Personalization and Journey Builder integration ties all of your customers’ experiences together—whether customers are on your website, talking to your call center, or entering loyalty numbers into your point of sale. Using Personalization Journey Builder Activity, when your customers open your mobile app or navigate to your website, they see banners and recommendations. These banners and recommendations are based on where the customers are in the journey you created in Journey Builder, such as a Back to School journey.

For example, while on a Back to School journey, a retail customer finishes purchasing uniforms for a student. Personalization Journey Builder Activity suggests a backpack that fits the age and color choices of the student.

Meanwhile, another customer on a bank’s Back to School journey signs up for a student checking account. Personalization Journey Builder Activity suggests a credit card that’s popular with college students, and helps build a credit profile.