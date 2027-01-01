---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7892810814f343fb4a8957a82d6d454911e4f6e9ab170e7e4b9eceacc8bedf2a
title: Mobile, Push Notification, or Notification Plugin Settings and Policies with Metadata API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/meta_mobile_notifications_push_plugins_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.meta_mobile_notifications_push_plugins_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f7968dd0b0a1464978addce1d4524bb8be9854f82bc389c3b0936c406f22e7a
description: Learn the metadata types available to configure an external client app’s mobile, push notification, and notification plugins with Metadata API.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Mobile, Push Notification, or Notification Plugin Settings and Policies with Metadata API

Learn the metadata types available to configure an external client app’s mobile, push notification, and notification plugins with Metadata API.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.666666666666664%">
        <col style="width:50%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76225e38">Metadata Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76225e41">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76225e44">Documentation</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e38 ">ExtlClntAppMobileSettings</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e41 ">Represents an external client app’s mobile app settings, such as screen lock on a
            mobile device</td>

          <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e44 "><a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntappmobilesettings.htm" target="_blank">ExtlClntAppMobileSettings</a> in <cite>Metadata API Developer Guide</cite></td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e38 ">ExtlClntAppMobileConfigurablePolicies</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e41 ">Represents an external client app’s mobile policies configuration</td>

          <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e44 "><a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntappmobileconfigurablepolicies.htm" target="_blank">ExtlClntAppMobileConfigurablePolicies</a> in <cite>Metadata API Developer Guide</cite></td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e38 ">ExtlClntAppNotificationSettings</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e41 ">
            <p>Represents an external client app’s notification subscriptions for mobile
            </p>
            <p style="margin-bottom:0;">Requires the OAuth plugin. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.meta_enable_oauth_plugin.htm&amp;release=264.0.0&amp;type=5" title="In an external client app, the package.xml manifest file references the settings and policies files for each plugin. To enable external client app plugins, configure the settings files and reference the plugin in the manifest file.">OAuth Plugin Enablement with Metadata API</a>.</p>
          </td>

          <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e44 "><a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntappnotificationsettings.htm" target="_blank">ExtlClntAppNotificationSettings</a> in <cite>Metadata API Developer Guide</cite></td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e38 ">ExtlClntAppPushSettings</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e41 ">
            <p>Represents an external client app’s push notification settings </p>
            <p style="margin-bottom:0;">Requires the
              OAuth plugin. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.meta_enable_oauth_plugin.htm&amp;release=264.0.0&amp;type=5" title="In an external client app, the package.xml manifest file references the settings and policies files for each plugin. To enable external client app plugins, configure the settings files and reference the plugin in the manifest file.">OAuth Plugin Enablement with Metadata API</a>.</p>
          </td>

          <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e44 "><a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntapppushsettings.htm" target="_blank">ExtlClntAppPushSettings</a> in <cite>Metadata API Developer Guide</cite></td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e38 ">ExtlClntAppPushConfigurablePolicies</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e41 ">
            <p>Represents an external client app’s push notification policies configuration
            </p>
            <p style="margin-bottom:0;">Requires the OAuth plugin. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.meta_enable_oauth_plugin.htm&amp;release=264.0.0&amp;type=5" title="In an external client app, the package.xml manifest file references the settings and policies files for each plugin. To enable external client app plugins, configure the settings files and reference the plugin in the manifest file.">OAuth Plugin Enablement with Metadata API</a>.</p>
          </td>

          <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d76225e44 "><a href="https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntapppushconfigurablepolicies.htm" target="_blank">ExtlClntAppPushConfigurablePolicies</a> in <cite>Metadata API Developer Guide</cite></td>

        </tr>
      </tbody>
    </table>