---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 198a15ccb2b3a4666483767c4cd6319f81040600b6ca1dbcda4081edaff5b4e3
title: Control Access and Security for the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 861d7c5d40dab04df26277eaf8645bec37033c0b02834d706809b4ae61ed98e1
description: By default, all users in your organization can log in to Salesforce for Android and iOS. However, you can control access to all versions of the Salesforce mobile app and configure security policies through a mix of settings and connected app attributes.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Control Access and Security for the Salesforce Mobile App

By default, all users in your organization can log in to Salesforce for Android and iOS. However, you can control access to all versions of the Salesforce mobile app and configure security policies through a mix of settings and connected app attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11271e86">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e86 ">To edit your Salesforce for Android and Salesforce for iOS settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e86 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e86 ">To view your Salesforce for Android and Salesforce for iOS settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e86 ">View Setup and Configuration</td>

        </tr>
      </tbody>
    </table>

## Settings

You can turn on and turn off onboarding tips, feedback, and the importing of contacts from the Salesforce Settings page. These settings apply to your full org.

From Setup, enter Settings in the Quick Find box, then select **Salesforce Settings**.

## Connected Apps

You can control security and access for the Salesforce mobile app using settings components that are installed from the managed Salesforce connected apps package. You can view and edit the settings for each of the apps, including controlling user access with profiles, permissions, and IP range restrictions, from the Manage Connected Apps page.

The Salesforce for Android and Salesforce for iOS components are automatically installed when one of your users installs the Salesforce mobile app from the App Store or Google Play on a mobile device and authenticates with your organization by logging in to the Salesforce mobile app. Alternatively, you can manually install [Salesforce and Chatter Apps connected apps package](https://appexchange.salesforce.com/listingDetail?listingId=a0N3000000B4cUuEAJ) so you can review and modify the default security and access settings before rolling out the Salesforce mobile app to your users.

From Setup, enter Connected Apps in the Quick Find box, then select **Manage Connected Apps**. Click **Edit** for the app you want to modify.

## Connected App Attributes

You can use connected app custom attributes to manage in-app security policies, such as disabling copying and pasting from the Salesforce mobile app. Several of the Salesforce mobile app custom attributes have a default value that automatically applies when a user logs in to Salesforce for Android or Salesforce for iOS. If the values are appropriate for your org, you’re all set.

To change a default value, or configure an attribute that doesn’t have a default setting, go to Setup. Enter Connected Apps in the Quick Find box, select **Manage Connected Apps**, then click the name of the connected app you want to modify. In the Custom Attributes section on the connected app page, click **New** and enter the attribute name and value.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_important.png)

Important Remember to wrap attribute values in quotation marks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.93333333333333%">
          <col style="width:33.06666666666666%">
          <col style="width:13.333333333333334%">
          <col style="width:26.666666666666668%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11271e199">Attribute Key</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11271e202">Attribute Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11271e205">Platform</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11271e208">Description</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>DISABLE_ACTIVITY_TIMELINE</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 ">
              <ul>
                <li>
                  <code>TRUE</code>
                </li>

                <li>
                  <code>FALSE</code>
                </li>

              </ul>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 ">
              <ul>
                <li>If set to <code>TRUE</code>, disables the mobile activity
                  timeline on supported record types.</li>

                <li>If set to <code>FALSE</code>, enables the mobile activity
                  timeline for leads, opportunities, accounts, and contacts. On these record types, iOS
                  users can view all of the tasks, events, and emails associated with a record in one
                  convenient feed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>DISABLE_EXTERNAL_PASTE</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 "><a name="salesforce_app_security__ul_tbp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_tbp_ksd_vfb">
                <li>
                  <code>TRUE</code>
                </li>

                <li>
                  <code>FALSE</code>
                </li>

              </ul>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">Android, iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 "><a name="salesforce_app_security__ul_ubp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_ubp_ksd_vfb">
                <li>If set to <code>TRUE</code>, disables copying and pasting
                  within and outside of the Salesforce mobile app.</li>

                <li>If set to <code>FALSE</code> (default if attribute value isn't
                  defined), lets users copy and paste within and outside of the Salesforce mobile app.</li>

                <li>The <code>DISABLE_EXTERNAL_PASTE</code> attribute doesn’t
                  affect Share extensions on iOS.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>ENABLE_SHARE</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 ">
              <ul>
                <li>
                  <code>TRUE</code>
                </li>

                <li>
                  <code>FALSE</code>
                </li>

              </ul>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">Android, iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 "><a name="salesforce_app_security__ul_enable_share"><!-- --></a>
              <ul id="salesforce_app_security__ul_enable_share">
                <li>If set to <code>TRUE</code> (default if attribute value isn’t
                  defined), lets users share a direct link to a page via the share icon.</li>

                <li>If set to <code>FALSE</code>, removes the share icon from all
                  shareable pages in the Salesforce mobile app.</li>

                <li>Note that users can still select "share" in the iOS popup menu. The
                  <code>ENABLE_SHARE</code> attribute only removes the share icon from the
                  Salesforce mobile app. For information on controlling the "Share" menu on iOS,
                  see <a href="https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Enhanced Mobile App
                    Security</a>.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>FORCE_EMAIL_CLIENT_TO</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 ">
              <p>The email app’s URI scheme. </p>
              <p>Can differ by platform. For example, here's an Android
                URI scheme example for Blue Mail, and an iOS URI scheme example for
                Gmail.</p>
              <p>Android:</p>
              <p><code>https://play.google.com/store​/apps/details?id​=me.bluemail.mail&amp;hl</code></p>
              <p>iOS:</p>
              <p style="margin-bottom:0;"><code>googlegmail:///​co?to=</code></p>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">Android, iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 ">
              <p>If a user taps on an email action in the Salesforce mobile app, the user is
                directed to the email app specified in the attribute value.</p>
              <p>You can specify one
                email app only.</p>
              <p>The attribute value that you enter depends on the email app
                and the device platform.</p><a name="salesforce_app_security__ul_vbp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_vbp_ksd_vfb">
                <li>For Android, use the URI listed in the Google Play Store for the desired email
                  app.</li>

                <li>For iOS, do an Internet search to locate the URI scheme for the desired email
                  app. For example, search for <kbd>iOS Mail URI scheme</kbd>.</li>

                <li>On 3D Touch® devices, a user is able to select from all available email
                  clients when they touch and hold an email address on Visualforce pages and
                  record pages.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>HIDE_SEARCH_ICON_FOR_LIGHTNING_APP</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 "><a name="salesforce_app_security__ul_gm4_thh_sbc"><!-- --></a>
              <ul id="salesforce_app_security__ul_gm4_thh_sbc">
                <li>”APP_NAME_1,APP_NAME_2”</li>

                <li>The value is a string wrapped in quotes containing one or more lightning app developer
                  names, separated by commas. Don’t include spaces. Example value:
                  “gCRM_Relationship_360,GCRM_Global_CRM”</li>

              </ul>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">Android, iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 ">
              <p>With this custom attribute defined and set for an app developer name, users
                don’t see the global search icon in the top navigation of that app. </p>
              <p style="margin-bottom:0;">Note that
                this attribute only hides the global search icon for the specified Lightning apps.
                It doesn’t hide the global search icon from the Salesforce mobile app itself
                (Chatter for iOS or Chatter for Android).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>SHOW_OPEN_IN</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 "><a name="salesforce_app_security__ul_ybp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_ybp_ksd_vfb">
                <li>
                  <code>TRUE</code>
                </li>

                <li>
                  <code>FALSE</code>
                </li>

              </ul>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">Android, iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 "><a name="salesforce_app_security__ul_zbp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_zbp_ksd_vfb">
                <li>If set to <code>TRUE</code>, lets users share a file from the
                  Salesforce mobile app via a link to the file, or open a Salesforce file in a third-party
                  app.</li>

                <li>If set to <code>FALSE</code>, disables users from sharing a
                  file from the Salesforce mobile app or opening a Salesforce file in a third-party
                  app.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e199 ">
              <code>SHOW_PRINT</code>
            </td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e202 "><a name="salesforce_app_security__ul_acp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_acp_ksd_vfb">
                <li>
                  <code>TRUE</code>
                </li>

                <li>
                  <code>FALSE</code>
                </li>

              </ul>
            </td>

            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e205 ">iOS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11271e208 "><a name="salesforce_app_security__ul_bcp_ksd_vfb"><!-- --></a>
              <ul id="salesforce_app_security__ul_bcp_ksd_vfb">
                <li>If set to <code>TRUE</code>, lets users print from the
                  Salesforce mobile app.</li>

                <li>If set to <code>FALSE</code>, disables printing from the
                  Salesforce mobile app.</li>

              </ul>
            </td>

          </tr>


        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_tip.png)

Tip Connected app attribute changes take effect when users force quit the Salesforce mobile app or when they log in to a new session. To make sure that new or modified settings take effect for all users, we recommend that you revoke access to the Salesforce mobile app so everyone is required to log in again.

We also recommend that you warn users about the changes you intend to make, especially if you’re going to restrict activities that were previously available. The Salesforce mobile app doesn’t show messages or indicators that connected app settings have changed.