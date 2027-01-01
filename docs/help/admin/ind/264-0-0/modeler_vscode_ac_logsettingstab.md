---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8995bcea52e2d58f29742ed29127cb57e09b2c50cd36d066e74571559f50ee3
title: Log Settings Tab in the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_logsettingstab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_logsettingstab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02372ba6e3a12c4e379adf24ff3cac47855c240cba8e9c2c78021cc03101115
description: The Log Settings tab in the mobile app debug screen—launched by tapping three times—displays log-specific fields for the mobile device.
products:
  - Consumer Goods
release: "264"
---
# Log Settings Tab in the Mobile App

The Log Settings tab in the mobile app debug screen—launched by tapping three times—displays log-specific fields for the mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The debug screen is supported in the mobile app only if the Debug Window option is enabled by the admin in Sync Management.

The table describes the fields in the Log Settings tab.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52277e68">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52277e71">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Enable Logs and
            AppLogs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">
            <p>The fields have these subfields:</p>
            <ul>
              <li>ON / OFF: Specifies whether to store logs associated with the app.</li>
              <li>Clear logs: Clears the logs that are stored on the device.</li>
              <li>Flush logs: Flushes the cached logs that are stored on the device.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Log level</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">Read-only field. Indicates the log level of the mobile device. The log level indicates
            the severity of a log message that is associated with an exception. Based on the log level of
            the device, the logs that have equal or higher severity are sent to the backend so that the
            admins can verify and solve the issues.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Auto transfer</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">Read-only field. Indicates whether the automatic transfer of the logs to the backend is
            enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Buffer size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">Configures the buffer size for the JavaScript Log class. The value set in this field
            takes effect only if logs are enabled. The minimum value is 100 and the maximum value is
            70000. The default buffer size is 10000.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Log files count</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">Configures the number of log files used. As rolling logs are used, when the last log
            file is full, the first log file is overwritten. The minimum value is 1 and the maximum value
            is 5. The default number of log files is 3.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Log files size(kB)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">
            <p>Configures the size of each log file. The minimum size is 1 MB and the maximum size is 10
              MB. The default file size is 1 MB.</p>
            <p style="margin-bottom:0;">If Trace Mode is enabled in Sync Management, the default number of log files is 3 and the
              default file size is 10 MB.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Logs to console</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">Specifies whether to display logs in the JavaScript console (JS Console tab).</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Log business logic performance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">
            <p>Specifies whether to display performance logs for business logic. If enabled, the
              performance logs are displayed in the AppLogs tab.</p>
            <p>If Trace Mode is enabled in Sync Management, the Log business logic performance field is
              auto-enabled. This feature prevents a mobile
              app
              user from restarting the mobile
              app to
              view the performance logs.</p>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If Trace Mode is enabled and then disabled in the app, the Log business logic
                    performance field continues to be disabled even if it was enabled manually before you
                    enabled Trace Mode.</div>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e68 ">Truncate log messages</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52277e71 ">Specifies whether to truncate log messages. If enabled, long messages are truncated
            before being written to the logs. Truncated log messages can have up to 1024
            characters.</td>

        </tr>
      </tbody>
    </table>