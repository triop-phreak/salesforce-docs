---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4201d10df3e214ae0da4ef88e6d47b849c09e1c41eed03677e3fa7719df3f9
title: Device Details Edit Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_device_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_device_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a53dd442e634ade6ab6ee2170286d5d1edea893fc1539fc934e9b2659c135d27
description: The Device Details Edit page shows a mobile device's general information, API usage, and lets you send remote requests to it.
products:
  - Consumer Goods
release: "264"
---
# Device Details Edit Page

The Device Details Edit page shows a mobile device's general information, API usage, and lets you send remote requests to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The Device Details Edit page provides the details of a mobile device in the General Information section and the details of the utilization of the API calls in the API Calls section. Additionally, you can create remote requests to control and change the logging behavior of a mobile device from this page.

## General Information

Shows information about a mobile device.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e80">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e83">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">User of mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Installation Id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Unique identifier of an installation of a CG Cloud offline mobile app on the mobile
              device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Installation Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Installation date of the CG Cloud offline mobile app on the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Deployment Package</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">The name of the Deployment Package record installed on the mobile device. The value of
              this field is auto-generated whenever a Deployment Package is initiated and saved.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Latest Sync State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">
              <p>Status of the latest sync request. Possible values are:</p>
              <ul>
                <li>SyncError</li>
                <li>Synchronized</li>
                <li>Synchronizing</li>
                <li>AwaitingSynchronization</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Sync Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Indicates the health of the Sync app on the mobile device using a traffic light
              indicator (Green for G, Yellow for Y, Red for R). This field derives values from the Device
              Status picklist. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Framework Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">
              <p>Indicates the health of the Consumer Goods Cloud offline mobile app framework using a
                traffic light indicator (Green for G, Yellow for Y, Red for R). This field derives values
                from the Device Status picklist. </p>
              <p style="margin-bottom:0;">The framework module manages the offline app framework
                such as UI, business logic, and events.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Client App Id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Client App ID or configuration assigned to the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Records with Error</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Total number of errors encountered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Records Pending</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Number of records to sync.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Last Connection</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Last connection when an upload or a download was attempted.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Last Successful Download</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Last successful download when the sync status was received.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Last Successful Upload</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Last successful upload when the last sync status was received.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Free Disc Space</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Available space on the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Platform</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Operating system of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Device Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Model name of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Device OS Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Operating system version details of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Encrypted</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Indicates whether the client database is encrypted. You can choose to show or hide the
              encryption key. Configure this field from the Sync Configuration page. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Trace Mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Indicates whether the mobile device is in Trace Mode.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e80 ">Multi Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e83 ">Indicates whether the multi-channel feature is enabled for the mobile device.</td>

          </tr>
        </tbody>
      </table>

## API Calls

Shows utilization of API Calls.

 
| Field Name | Description |
| --- | --- |
| Total API Calls Up | Sum of all API calls grouped by Upload syncs since the first installation of the CG Cloud offline mobile app or the last reset of the CG Cloud offline mobile app. |
| Total API Calls Down | Sum of all API calls grouped by Download syncs since the first installation of the CG Cloud offline mobile app or since the last reset of the CG Cloud offline mobile app. |
| Total API Calls NFT | Sum of all API calls grouped by NFT syncs since the first installation of the CG Cloud offline mobile app or since the last reset of the CG Cloud offline mobile app. |
| Total API Calls Misc. | Sum of all API calls (except Upload, Download and NFT syncs) since the first installation of the CG Cloud offline mobile app or since the last reset of tCG Cloud offline mobile app. A few examples of such API Calls are Meta Data Calls, NFT configuration, and Token refresh. |
| Total API Calls | Sum of all API calls. |
| Resets | Total number of resets done. |
| Last Reset | Timestamp of the last reset. |
| Average API Calls Up per day | Average of API calls grouped by Upload syncs per day. |
| Average API Calls Down per day | Average of all API calls grouped by Download syncs per day. |
| Average API Calls NFT per day | Average of all API calls grouped by NFT syncs per day. |
| Average API Calls Misc. per day | Average of all API calls (except Upload, Download and NFT syncs) per day. |
| Average API Calls per day | Average of all API calls per day. |

## Device Status History

Shows utilization of API Calls.

 
| Field Name | Description |
| --- | --- |
| Name | System-generated name. |
| User | Name of the mobile device user. |
| Device Model | Device model name of the mobile device. If the CG Cloud offline mobile app isn’t running on any device, the Device Model name is displayed as Web Browser. |
| Free Disk Space | Available space on the mobile device in MB. |
| Installation Date | Installation date of the CG Cloud offline mobile app on the mobile device. |
| App Version | CG Cloud offline mobile app version installed on the mobile device. |
| Deployment Package | Name of the Deployment Package on the mobile device. |
| Sync Status | Health status of the sync. |
| FW Status | Combined health status of the Framework and Application areas. |
| Last Connection | Last connection when an Upload or a Download was attempted. |
| Last Successful Download | Last successful download when the last sync status was received. |
| Last Successful Upload | Last successful upload, when the last sync status was received. |
| Records with Error | Number of records that had issues during the last sync. If the CG offline mobile app is removed and reinstalled, this value is set to 0. |
| RecordsPending | The number of records that have changed and must be synced with the backend. |
| TraceMode | Status of Trace Mode in the mobile device based on the value set in the Device Details Edit page. |

## Remote Requests Section

Places a remote request with the configured parameters for the selected request.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e623">Options</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e626">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 ">Activate Debug Window</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">
              <p>Select to show the Debug Window dropdown list. The available options for the Debug
                Window are:</p>
              <ul>
                <li>ON: User of the mobile device can triple tap on the home screen or dashboard in the
                  mobile device to access the application tech panel, which has application settings on the
                  mobile device, synchronization engine state, events, and logs.</li>
                <li>OFF: Users can’t triple tap to access the application tech panel.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 ">Activate Trace Mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">
              <p>Select to show the Trace Mode Duration (hours) drop down list. The available options
                for Trace Mode Duration are: OFF, 1, 2, 4, 8, 16, 24, and 48. The values are in hours. </p>
              <p>If
                a valid duration is selected, when the mobile device is connected to the server, the mobile
                device is put in trace mode till the duration specified in this field. In the trace mode,
                the log level of the device is automatically set to debug and the mobile device logs
                everything and the logs are transferred to the backend.</p>
              <p>In combination with the
                activated Debug Window, you can manually deactivate the trace mode by overwriting the
                activation based on the Trace Mode Duration configuration. The follow-up syncs don’t put
                the mobile device into the trace mode again since the command for the activation based on
                the Trace Mode Duration setting is sent only one time.</p>
              <p>If the Debug Window isn’t
                activated and the mobile device has been set to Trace Mode, then you can’t influence the
                Trace Mode on the mobile device. The Trace Mode Duration settings influence the Framework,
                Application logs, and the sync engine.</p>
              <p>If the Trace Mode Duration is configured with
                a value other than OFF, select a Log Area to select the area that’s put into Trace Mode.
                The available options for log areas are:</p>
              <ul>
                <li>All: Trace mode is configured for both Sync engine logs and the mobile framework and
                  application.</li>
                <li>Synchronization: Trace mode is configured only for the Sync engine logs.</li>
                <li>Application: Trace mode is configured only for the mobile framework and application
                  logs.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 "><a href="https://help.salesforce.com/s/articleView?id=ind.se_task_clear_upload_failure_request.htm&amp;language=en_US&amp;type=5" target="_blank">Clear Upload Failures</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">
              <p>Select to show the Clear Records Till field. In the Clear Records Till field select a
                timestamp from which the records of upload failed are removed from the queue. The Clear
                Upload Failures feature uses these configuration approaches:</p>
              <ul>
                <li>If the Upload Issue Management flag is enabled for a tracked object, the failed records
                  associated with the tracked object are cleared from the upload queue. The _syncStatus
                  value for these failed records is marked as Not Syncable within the cas-mobile.db
                  file.</li>
                <li>If the Upload Issue Management flag is disabled for a tracked object, the failed
                  records associated with the tracked object are cleared from the upload queue and deleted
                  from the database.<ul>
                    <li>If a record is new, it’s deleted from the database</li>
                    <li>If a record exists and the update failure takes place,the mobile device retrieves the
                      latest version of the record from Salesforce again within the next sync attempt.</li>
                  </ul>
                </li>
              </ul>
              <p style="margin-bottom:0;">The system created a log with all the details of the cleared (or deleted) records. You
                can view and download these details from the Request History section. The Upload Issue
                Management flag is applicable for each Tracked Object. You can configure the flag in the
                respective Tracked Object configuration screen.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 ">Request Logs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">Select to request the application and framework log file of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 ">Request Statistics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">Select to request the mobile device database (CasMobile.db) statistics.</td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 ">Reset API Stats</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">Select to reset the total counters on the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 "><a href="https://help.salesforce.com/s/articleView?id=ind.se_task_resupply_request.htm&amp;language=en_US&amp;type=5" target="_blank">Resupply</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">Select to show the New Resupply Request section. The Resupply request enables
              resending of all records required on a mobile device for selected tracked objects during
              sync. In the New Resupply Request section, select the required tracked objects.</td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e623 ">Request Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e626 ">
              <p>Select to show the Create new Request Data section. Use Request Data to retrieve
                record data from a device. You can also restrict the requested data using these approaches:</p>
              <ul>
                <li>Select the desired fields of a tracked object. Only the data related to these fields
                  within the tracked object record is synced during the sync process to the mobile device.
                  If you don’t select any field, the ID field is selected by default.</li>
                <li>Select the record IDs of the selected tracked object to send only the data associated
                  with the specified records from the mobile device to Salesforce during sync. If you don’t
                  enter any record ID, then data for all records of the selected tracked object is sent from
                  the mobile device to Salesforce during sync.</li>
              </ul>
              <p>Select the order in which the requested tracked object records are retrieved based on
                their Last Modified Date. You can select from these options:</p>
              <ul>
                <li>Descending: Latest records are retrieved first.</li>
                <li>Ascending: Oldest records are retrieved first.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Pending Requests Section

The remote requests appear in this section till a mobile device processes the request after a sync.

## Request History Section

After the mobile device processes the request and sends the response to Salesforce, the request appears in this section based on timestamp. The display sorts the requests from latest to oldest. The maximum number of requests that are shown is 1000. If you reinstall the CG Cloud offline mobile app, the older requests are removed from this section. Based on the request initiated and executed, you can do these actions from this section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e786">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e789">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e786 ">Download Log</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e789 ">To download sync logs, application logs and failed records from the server.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e786 ">View Failures</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e789 ">To view records that failed during the sync process.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e786 ">Download Statistics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e789 ">To download the mobile device database (CasMobile.db) statistics.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e786 ">Download</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e789 ">
              <p>Available for the Clear Upload Failures and the Request Data remote requests.</p>
              <ul>
                <li>Clear Upload Failures request: To download the ZIP file that contains the file of
                  removed failure records from the upload queue.</li>
                <li>Request Data request: To download the ZIP file that contains the file of the requested
                  data.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e786 ">View Cleared Records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e789 ">To view the cleared records in a JSON viewer.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e786 ">View Requested Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e789 ">
              <p>To view the requested data of a tracked object in a JSON viewer. A maximum of 30 MB of
                uncompressed data can be retrieved from a mobile device.</p>
              <p>If this limit is exceeded, data
                is retrieved based on the selected sort order. If this limit is exceeded and not all data
                is retrieved, the <code>done</code> flag within the JSON file is
                set to false.</p>
              <p>If all records aren’t retrieved, trigger a Request Data request with
                record IDs to retrieve the desired data. If the device is unable to process the requested
                data because the volume of data is high, the request is processed but data isn’t
                uploaded.</p>
              <p style="margin-bottom:0;">For large data, to find a specific content more efficiently and quickly,
                download the corresponding remote request ZIP file rather than using the built-in JSON
                viewer.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Request Details Page

From the Pending Requests or the Request History section, click a request name under the Name column for a request to show the request details in a separate page.

 
| Field Name | Description |
| --- | --- |
| Request Type | Type of the request. |
| Requested By | Name of the user who requested the resupply. |
| Requested At | Date and time when the request was triggered. |
| State | State of the request, which can be either Pending or Processed. |
| User | The name of the mobile device user for whom resupply is requested. |
| Installation Id | Unique Id associated with a mobile device for which resupply is requested. |
| Client App Id | Client App ID assigned to the mobile device. |
| Selected Tracked Object(s) | Selected tracked objects for sync for a Resupply request. |
| Trace Mode Duration\[hours\] / Log Area | Duration and the functional area included in Trace Mode for an Activate Trace Mode request. |
| Clear Records Till | The timestamp up to which the upload failure records are cleared for a Clear Upload Failures request. |
| Debug Window | Indicates whether Activate Debug Window is enabled as a part of an Activate Debug Window request. |
| Request Details | Selected tracked object for a Request Data request. |

#### See Also

- [Remote Requests](https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_remote_request.htm&type=5&language=en_US)