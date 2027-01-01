---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 745779d39058c56d2c56879971ab3bfe5b889175993f3cb2bb681e48103c1fdc
title: Integrate Personalization with Audience Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_marketing_cloud_audience_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_marketing_cloud_audience_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d04671abf3ccad4bc338ab76d46fed77397920aafb92911e4f3e80c0ef1a85bc
description: Share data between Marketing Cloud Personalization and Marketing Cloud Audience Studio. Send file-based data to Audience Studio. Receive data from Audience Studio via client-side sync and ETL data feeds.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Integrate Personalization with Audience Studio

Share data between Marketing Cloud Personalization and Marketing Cloud Audience Studio. Send file-based data to Audience Studio. Receive data from Audience Studio via client-side sync and ETL data feeds.

## Integration Overview

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65958e41">Integration Feature </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65958e44">Description </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e41 ">
              <p style="margin-bottom:0;">Direction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e44 ">
              <p style="margin-bottom:0;">To and from Marketing Cloud Audience Studio</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e41 ">Integration Type (Inbound)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e44 ">
              <p>Data in from Marketing Cloud Audience Studio:</p>
              <ul>
                <li>Client-side sync</li>

                <li>ETL data feeds</li>

              </ul>
              <ul>
                <li>File-based</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e41 ">Integration Type (Outbound)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e44 ">
              <p>Data out to Marketing Cloud Audience Studio:</p>
              <ul>
                <li>File-based</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e41 ">Data Synchronization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65958e44 ">
              <p style="margin-bottom:0;">One-off or nightly</p>
            </td>

          </tr>
        </tbody>
      </table>

## How Integration Works

- Capture and store additional Marketing Cloud Audience Studio attributes as custom user profile attributes to inform Personalization segmentation and experience targeting.
- Help inform retargeting efforts by passing Personalization segment membership to the page.
- Pass Personalization segments using SFTP to Marketing Cloud Audience Studio for retargeting purposes.

For more information, see [Export a Segment to the Marketing Cloud Personalization SFTP](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_sftp.htm&release=264.0.0&type=5 "Set up a nightly feed or a one-time export to synchronize segments with the Personalization SFTP. You can then use these segments in other systems to target cross-channel communications. For example, you can synchronize a segment to Marketing Cloud Engagement to target a specific group with an email communication.") and [About ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_about.htm&release=264.0.0&type=5 "Learn more about loading data into Marketing Cloud Personalization.").

#### See Also

- [Marketing Cloud Audience Studio](https://help.salesforce.com/s/articleView?id=000879892&type=1&language=en_US)