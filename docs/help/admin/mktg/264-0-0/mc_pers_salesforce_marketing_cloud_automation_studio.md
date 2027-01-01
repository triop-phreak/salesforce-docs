---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbafe8a0def8a75cb8c11593eaf893ba9a355796ab4d8ceaf9f9dee45f144fc
title: Integrate Personalization with Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_marketing_cloud_automation_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_marketing_cloud_automation_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a9b5955f1fb522ea27bc251a9673b5059b7d8cbf726c02428fc27845f0c7b50
description: Share data between Marketing Cloud Personalization and Marketing Cloud Automation Studio. Import data from Automation Studio using ETL data feeds. Export Personalization segments to Automation Studio.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Integrate Personalization with Automation Studio

Share data between Marketing Cloud Personalization and Marketing Cloud Automation Studio. Import data from Automation Studio using ETL data feeds. Export Personalization segments to Automation Studio.

## Integration Overview

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73183e41">Integration Feature </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73183e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d73183e41 ">
              <p style="margin-bottom:0;">Direction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73183e44 ">
              <p style="margin-bottom:0;">To and from Automation Studio</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d73183e41 ">Integration Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73183e44 ">
              <p style="margin-bottom:0;">File-based </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d73183e41 ">Data Synchronization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73183e44 ">
              <p style="margin-bottom:0;">One-off or nightly</p>
            </td>

          </tr>
        </tbody>
      </table>

## Import from Marketing Cloud Engagement

- Use Personalization’s SFTP site as the file location.
- Marketing Cloud Engagement data extensions are extracted using Personalization’s SFTP site as the destination in Automation Studio.
- Personalization polls SFTP for new ETL files every 15 minutes for import.

For more information, see [About ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_about.htm&release=264.0.0&type=5 "Learn more about loading data into Marketing Cloud Personalization.").

## Export to Marketing Cloud Engagement

- Export from any Personalization segment.
- The process uses the Segment Exporter Gear.
- Exports to Personalization’s SFTP site.
- Export types: manual (full or delta), nightly (delta)

For more information, see [Export Segments to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud.htm&release=264.0.0&type=5 "Configure a process in Automation Studio to automatically load CSV export files from the Personalization system to data extensions in Marketing Cloud Engagement. Complete these tasks in sequence.").

#### See Also

- [Marketing Cloud Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio.htm&language=en_US)