---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b84944edbc8d4b5ba77a01eea77c5eac39e671043567190d938fb755f6935c2
title: Compare Web and Mobile App Alert Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_web_mobile_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_web_mobile_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d99ff18a74a60ef53567dd8eb58ccd1ffc92f8a7dacd81593a335a57a9116be5
description: Use this table to compare how alert behavior and visibility work across the web and mobile platforms.
products:
  - Life Sciences
release: "264"
---
# Compare Web and Mobile App Alert Behavior

Use this table to compare how alert behavior and visibility work across the web and mobile platforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246936e68">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246936e71">Web</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246936e74">Mobile</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Alert Display Location</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">
              <p>Alerts appear on the home page of the Life Sciences Commercial app or a specific record
                page, depending on configuration.</p>
              <ul>
                <li>Notifications: Alerts tab on the Notifications List Lightning component</li>

                <li>Recommendations: Recommendations tab on the Notifications List Lightning component</li>

                <li>Guided Actions: Alerts tab on the Notifications List Lightning component</li>

                <li>Announcement: Announcements Lightning component on the home page</li>

              </ul>
            </td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">
              <p>Alerts appear in multiple contexts, including the home page, global notifications
                experience, record pages, and tabs.</p>
              <p>Users open alerts from the bell icon in the app header. The message pane organizes
                notifications into the Alerts, Recommendations, and Guided Actions tabs.</p>
              <ul>
                <li>Notifications: Alerts tab</li>

                <li>Recommendations: Recommendations tab</li>

                <li>Guided Actions: Guided Action tab</li>

                <li>Announcement: Announcements Lightning component on the home page</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Number of Alerts Displayed</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">
              <p>The total number of alerts shown in the Alerts and Recommendations tabs depends on the
                number of records configured in the Notifications List Lightning component.</p>
              <p style="margin-bottom:0;">When the
                display limit is reached, older alerts are automatically removed as new alerts arrive, even
                if they haven’t expired.</p>
            </td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">Users can scroll to view all available alerts on mobile. Component configurations
              don’t limit alerts.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Actions Users can Perform</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">
              <ul>
                <li>View alerts</li>

                <li>Mark alerts as read<p>These actions are available by default and require no additional
                    configuration.</p>
                </li>

              </ul>
            </td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">
              <ul>
                <li>View alerts grouped by type in the message pane</li>

                <li>Complete tasks or actions directly from alerts</li>

                <li>Navigate to internal records, external websites, or external apps</li>

                <li>Dismiss or resolve alerts and if needed, provide a reason <p>Users can mark a message
                    as Dismissed or Resolved if you configure these actions in the Additional Message field
                    of the alert record. Users can select a reason when dismissing the alert, either
                    optionally or as a required step. Once the alert is dismissed or resolved, it’s removed
                    from the list and the alert status is updated through the App Alert User Response
                    record.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Alert Visibility Duration</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">
              <p>Use the Type and Valid Until Date fields to define the alert's visibility
                window.</p>
              <p style="margin-bottom:0;">Notifications, Recommendations, Guided Actions, and Announcements: Visible from their effective
                date until a user marks them as read or until they reach their Valid Until Date. If the
                Valid Until Date isn't set, the alert remains visible indefinitely.</p>
            </td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">
              <p>Use the Type and Valid Until Date fields to define the alert's visibility window.</p>
              <ul>
                <li>Notifications and Recommendations: Visible for a maximum of 7 days from the effective
                  date. If you set the Valid Until Date within this window, the alert is visible only until
                  that date. If set beyond 7 days, the standard 7-day limit still applies. Additionally,
                  users can manually dismiss alerts earlier if the Dismiss action is enabled.</li>

                <li>Guided Actions and Announcements: Visible longer than the 7-day period, with visibility
                  determined by the Effective Date and Valid Until Date. If the Valid Until Date isn't set,
                  the alert remains visible until the user manually dismisses the alert.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Sorting Logic</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">When multiple alerts exist for a record, they’re sorted by effective date, with the
              most recent appearing first.</td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">When multiple alerts exist for a record, they’re sorted by effective date, with the
              most recent appearing first.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Alert Content</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">
              <p>Use these fields to configure the alert content.</p>
              <ul>
                <li>App Alert: Message and Subject fields.</li>

                <li>Record Alert: Description and Subject fields.</li>

              </ul>
            </td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">
              <p>Use these fields to configure the alert content.</p>
              <ul>
                <li>App Alert: Message, Subject, and Additional Message fields.</li>

                <li>Record Alert: Description, Subject, and Additional Message fields.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e68 ">Deep Links and Action Buttons</td>

            <td data-label="Web" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e71 ">
              <p>Not supported.</p>
              <p style="margin-bottom:0;">Alerts don't include buttons or direct links to records or external
                systems because the Additional Message JSON field isn’t supported.</p>
            </td>

            <td data-label="Mobile" class="slds-cell-wrap" style="vertical-align:top;" headers="d246936e74 ">
              <p>Fully supported through the Additional Message field.</p>
              <p style="margin-bottom:0;">The Additional Message field
                supports a JSON structure for defining deep links, external URLs, action buttons, and tags.
                For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_enhance_alerts_additional_message_field.htm&amp;language=en_US" target="_blank"> Additional Message for App Alerts on Mobile</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>