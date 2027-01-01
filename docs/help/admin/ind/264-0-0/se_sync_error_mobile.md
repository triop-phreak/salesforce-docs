---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 259b225983bc0f08204990588d37e39c25e7574f5b92fc2e41e9d385459049bc
title: Sync Errors in CG Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_error_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_error_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9fc08a9a694bbe9cd03e098a53bb00a850e4179612184840c9a634943505276
description: Find error codes, descriptions, and resolutions for sync errors in the CG Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Sync Errors in CG Cloud Offline Mobile App

Find error codes, descriptions, and resolutions for sync errors in the CG Cloud offline mobile app.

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

If you encounter an error during initial sync, application start, or First Sync of the Day (FSOD), error codes appear in the offline mobile app. Here’s the list of error codes, description, and possible resolution for the errors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Sync Errors on Mobile Devices">
        <caption>Sync Errors on Mobile Devices</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7416e79">Error Code</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7416e82">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7416e85">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d7416e79 d7416e82 d7416e85 ">
              <strong>App launch errors</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U0000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">An error during initialization due to which the offline mobile app can’t
              continue.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Verify the configuration of the offline mobile app and try again.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U0001</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">No internet connection.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Connect to the internet.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U0002</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Unable to generate a unique
              LU
              for the device.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Work with your admin to verify the system configuration especially the profile’s
              access rights, permission sets, org-wide defaults.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d7416e79 d7416e82 d7416e85 ">
              <strong>Authentication errors</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">User authentication failed.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Enter the correct credentials and try again.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1001</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Attempt to log in with a User ID other than the registered user ID of the
              device.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Log in using the registered user Id.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1002</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Login isn’t possible as the host name isn’t available.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1003</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The launch URL used for starting the application isn’t valid.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Enter the correct launch URL.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1004</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The user is denied authorization.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Check whether the user id is valid and the you’ve the required permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1005</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The user canceled the log in process.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Try to sync again.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U1006</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The device is insecure and at least one device access security feature of the
              operating system must be enabled to run the app.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Enable the device access security feature of the operating system and try
              again.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d7416e79 d7416e82 d7416e85 ">
              <strong>Sync errors</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The Purge Data step failed.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2001</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Sync download failed.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2002</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Error while processing the downloaded data.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2003</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The user canceled the sync.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2004</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Sync was canceled as the token has expired.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2005</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Named query execution failed.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2006</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Mobile sales organization isn’t defined.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Define a mobile sales organization.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U2007</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Error while downloading metadata.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d7416e79 d7416e82 d7416e85 ">
              <strong>General error</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U9000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Limited or no network connectivity.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Connect to a stable internet connection.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d7416e79 d7416e82 d7416e85 ">
              <strong>Unknown error</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">U9999</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Error codes don’t match any of the default error codes.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Try to sync again.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d7416e79 d7416e82 d7416e85 ">
              <strong>TQ errors</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">TQNotRegisteredUser</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Offline mobile app is registered to another user.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Log in with the registered credentials.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">TQAppUpgradeRequiredMsg</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The app needs an upgrade to continue.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Download the latest app from the App Store.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">TQAuthenticationExpiryWarningMsg</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">The user took more that 5 minutes to authenticate the offline mobile app.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Enter credentials within 5 minutes of starting the offline mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">TQAuthenticateNowMsg</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Authentication expired.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Authenticate to continue using the offline mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e79 ">TQAuthenticationRequiredMsg</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e82 ">Authentication is required.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d7416e85 ">Authenticate or work offline.</td>

          </tr>
        </tbody>
      </table>