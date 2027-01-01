---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1d272946b693ec8b17f08c8d9eb962e70793ffcad1c0744c66d46b6bd520917
title: User Interface Changes During Synchronization Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_userinterfacechanges.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_userinterfacechanges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40e533fc2fa90b5f68e157d5dd2930236d3040d87f4f8f94dc9c21cfc1f6f97a
description: The Sync screen enables you to view the progress of different synchronization types step by step. After the synchronization process is initiated, user interaction is blocked until the synchronization completes.
products:
  - Consumer Goods
release: "264"
---
# User Interface Changes During Synchronization Process

The Sync screen enables you to view the progress of different synchronization types step by step. After the synchronization process is initiated, user interaction is blocked until the synchronization completes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The various steps and substeps that are involved in each synchronization type are defined in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67021e68">Synchronization Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67021e71">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67021e74">Steps</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67021e77">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Synchronization Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e68 ">Initial Sync</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e71 ">The first synchronization after the app is downloaded and installed.</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e74 ">
            <ul>
              <li>Connecting</li>

              <li>Downloading app content</li>

              <li>Loading configuration and tracked object metadata</li>

              <li>Initializing database</li>

              <li>Migrating and initializing scheduled jobs</li>

              <li>Downloading data</li>

              <li>Evaluating named queries and tracked objects</li>

              <li>Downloading tracked object records</li>

              <li>Configuring app</li>

              <li>Downloading more data</li>

              <li>Downloading named fetch tree data</li>

            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e77 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/download_app_content.png" alt="image"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Synchronization Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e68 ">First-Sync-of-Day </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e71 ">Cleans up the client database.</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e74 ">
            <ul>
              <li>Connecting</li>

              <li>Uploading data</li>

              <li>Downloading data</li>

              <li>Evaluating named queries and tracked objects</li>

              <li>Downloading tracked object records</li>

              <li>Fetching cleanup data, downloading IDs from the server that are still available and
                downloading missing records on the client</li>

              <li>Downloading on-demand data</li>

              <li>Downloading named fetch tree data</li>

            </ul>
            <ul>
              <li>Purging</li>

              <li>Downloading missing records</li>

              <li>Cleaning of named fetch tree registration records</li>

            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e77 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/purging.png" alt="image"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Synchronization Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e68 ">Synchronization at Application Start</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e71 ">The synchronization that is initiated every time the app is restarted.</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e74 ">
            <ul>
              <li>Connecting</li>

              <li>Downloading app content</li>

            </ul>
            <ul>
              <li>Loading configuration and tracked object metadata</li>

              <li>Initializing database</li>

              <li>Migrating and initializing scheduled jobs</li>

            </ul>
            <ul>
              <li>Uploading data</li>

              <li>Downloading data</li>

            </ul>
            <ul>
              <li>Evaluating named queries and tracked objects</li>

              <li>Downloading tracked object records</li>

            </ul>
            <ul>
              <li>Configuring app</li>

              <li>Downloading more data</li>

              <li>Downloading named fetch tree data</li>

            </ul>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d67021e77 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/download_upload_app_content.png" alt="image"></span>
          </td>

        </tr>
      </tbody>
    </table>

If a step within a synchronization process has substeps, then as each substep progresses, the dots under the sync icon change from gray to green. If there’s an error in a substep, the dots and the circle on the icon become red.

The UI also displays a connectivity icon near the synchronization screen to represent the network connectivity between the mobile device and the server. The table describes the different states of the connectivity icon.

 
| **Connectivity Icon** | Description |
| --- | --- |
| ![icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/icon_connection_good.png) | Indicates that the mobile device is connected to a network and the Salesforce backend is accessible. |
| ![icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/icon_connection_no.png) | Indicates that the mobile device is offline and there’s no network connectivity. |
| ![icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/icon_connection_bad.png) | Indicates that the mobile device is connected to a network and you either have a session timeout or the Salesforce backend isn’t accessible because of weak network connectivity. |

## Error Messages During Synchronization

A red error message is displayed on the screen if there are errors during the synchronization process. For Initial Sync and Synchronization at Application Start, click **OK** to continue syncing. For First Sync of the Day, after you click OK, the screen closes and you return to the Dashboard.

## Cancel Synchronization

The Cancel option is displayed in the First Sync of Day screen and allows you to cancel the initiated synchronization process.

## Errors While Uploading or Downloading Files During Synchronization

During the First Sync of the Day or the Initial Sync synchronization process, if an issue occurs while uploading or downloading files, a red exclamation mark is displayed. The mark continues to display even when the synchronization completes. An error message is also displayed on the sync screen on completion of the synchronization process. Click **OK** to close the sync screen.

## Sync Progress Messages

During Initial Synchronization, Application Start, and First Sync of the Day (FSOD), on the Sync Progress or Blocking screen, the mobile app performs data-intensive download operations. These operations are based on the project's data landscape and can take long. You can keep the mobile app users engaged during the sync progress by displaying entertaining sync progress messages. An admin for the sync backend can configure these sync progress messages. The changes to the sync message configurations are downloaded and become effective only during the Consumer Goods Cloud offline mobile app restart. The configured sync progress messages are displayed only during the Downloading data and Downloading more data steps.

Framework validates the sync progress messages received from the backend and determines their display on the sync progress screen at relevant steps. The first sync progress message is displayed if the synchronization is performed for more than 10 seconds. The sync progress message displayed changes every 10–20 seconds. No sync progress messages are displayed if they aren’t defined in the backend.

The table describes the categories of sync messages displayed by the mobile app.

 
| Sync Message Category | Description |
| --- | --- |
| Core sync messages | Represent all labels such as, Connecting, Downloading App Content, Configuring app, Downloading data, Downloading more data, and Purging and feedback messages such as errors and warning messages. These labels are displayed to the mobile app user within the blocking screen. The names of the labels are predefined and can’t be changed. These messages can be localized in the backend. |
| Static sync messages | Entertaining messages that correspond to a fixed message that is displayed exactly the way it’s configured. These messages can be created, edited, and localized in the backend. |
| Dynamic sync messages | Entertaining messages that display information about the total number of records that have already been downloaded. These messages can be created, edited, and localized in the backend. Framework determines and displays the downloaded record count at runtime. If the record count is zero, the dynamic message is ignored and isn’t displayed. |

## Sync Screen Background

If a mobile theme is selected, the Sync screen uses the background image of the theme. This theme is used for the Initial Sync and the Synchronization at Application Start processes in tablets. The background image is scaled to fit best to the screen and is anchored horizontally centered. The background image can change during the Initial Sync and the Synchronization at Application Start processes if any of these conditions are true:

- A new mobile theme is selected by a mobile app user.
- The mobile theme chosen by the mobile application user is no longer available on the mobile device.

If a user hasn’t selected a mobile theme or if the theme chosen isn’t available on the mobile, the Sync screen uses a theme-independent gray background. This background is used for the Initial Sync and the Synchronization at Application Start processes in tablets.

## Deployment Package

Deployment packages are used to expedite the deployment of platform customization changes, resulting in a deployment.zip file, to all or specific Consumer Goods Cloud offline mobile app users. After a deployment mobile package becomes available in the Consumer Goods Cloud offline mobile app, the package is downloaded. This package is downloaded by the Consumer Goods Cloud offline mobile app during synchronization, which includes the background sync, and is applied during mobile app start.

The name of the deployment package, for example, DMP-000017, installed on a mobile device is displayed in the sync progress (blocking) screen. It’s also displayed in the Version Information section within the About dialog that is available when a mobile app user taps the About button in the Consumer Goods Cloud offline mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

- When the mobile app is newly installed, there’s no stored information about the previously downloaded deployment packages.
- During Initial Synchronization process, the available deployment mobility packages in the Sync Management app is recognized and installed in the mobile app. The name of the deployment package is shown during the Configuring app step.
- During the Regular Sync or the First Sync of the Day (FSOD) processes, the name of the existing deployment package is shown during the Configuring app step.
- When the mobile app is relaunched and the deployment mobile package isn’t updated, the name of the existing package is shown during the Connecting synchronization step.
- When the mobile app is relaunched, the name of the existing deployment mobile package is displayed during the Connecting synchronization step. If the deployment package is updated in the Sync Management app, the name of the package is shown during the Configuring app synchronization step.