---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8b62a73e7541a6cf3042f0b1005d0edc87bcb5476cf70f5275c39b5c34da8a3
title: Authentication and Data Flow for Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_authentication_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_authentication_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b79cf4488beb6e15683419d4f1c0f839056b08c59f9009427cc31c9116d1b935
description: When you turn on Momentum, Salesforce creates a corresponding Momentum service on the Activity Platform Hyperforce infrastructure. Review how Momentum authenticates to connect to each data provider to understand the flow of data between connected systems.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Authentication and Data Flow for Momentum

When you turn on Momentum, Salesforce creates a corresponding Momentum service on the Activity Platform Hyperforce infrastructure. Review how Momentum authenticates to connect to each data provider to understand the flow of data between connected systems.

## Authentication and Authorization

For internal servers, encrypted private keys authenticate the integration between Salesforce first-party servers, where primary Salesforce data is stored, and Activity Platform Hyperforce infrastructure servers, where some Momentum data is stored. These keys are required when Momentum makes API calls to the infrastructure.

For external account authentication, Momentum uses secure OAuth 2.0 flows to connect. Momentum can be set up using global authorization, where a Salesforce admin authenticates on behalf of all users in the org, or user authorization, where every individual user must connect to their own account. All connections use token-based authentication with the activity data provider.

### Google

Momentum supports user authorization and global authorization for Google Workspace™.

Global authorization provides broad, admin-approved access to an entire service instance through a marketplace app with limited data access. The Salesforce admin manages the authentication for all users at the same time.

User authorization requires each user to connect to their own Google account after the Salesforce admin completes the required Momentum setup and configuration. Users manage their own account connections to Google.

### Microsoft

Momentum supports user authorization for Microsoft 365™. This authentication method requires each user to connect to their own Microsoft account after the Salesforce admin completes the required Momentum setup and configuration. Users manage their own account connections to Microsoft.

Momentum uses Client Credential Authentication flow as part of Microsoft Graph API authentication. Salesforce stores the certificate securely in a Salesforce managed vault and rotates it periodically.

We recommend that an Azure admin use the Admin Consent flow to automate scope authorization. Granting app permissions in advance can help prevent confusion by removing the need for additional authentication.

Microsoft Admin Consent URL  
| Authorization Level | Consent URL with App ID |
| --- | --- |
| User-Level | https://login.microsoftonline.com/common/adminconsent?client\_id=94253d21-07ad-4f9e-bfea-0e3586186a3a |

Delegated scopes are used by the logged-in user who connected their account. Application scopes are used on behalf of the application.

Microsoft OAuth Scopes   
| Scope | Permission Type | Description |
| --- | --- | --- |
| Calendars.Read | Delegated | Read user calendars |
| Calendars.ReadWrite | Delegated | Full access to user calendars |
| Mail.Read | Delegated | Read user mail |
| Mail.Send | Delegated | Send mail as a user |
| OnlineMeetingArtifact.Read.All | Delegated | Read user’s online meeting artifacts |
| OnlineMeetingRecording.Read.All | Delegated | Read all recordings of online meetings |
| OnlineMeetings.Read | Delegated | Read user’s online meetings |
| OnlineMeetings.ReadWrite | Delegated | Read and create user’s online meetings |
| OnlineMeetingTranscript.Read.All | Delegated | Read all transcripts of online meetings |
| OnlineMeetingTranscript.Read.All | Application | Read all transcripts of online meetings |
| User.Read | Delegated | Sign in and read user profile |

### Zoom

Momentum supports user authorization and global authorization for Zoom.

With user authorization, Zoom requires that each user connect to their own account after the Salesforce admin completes the required Momentum setup and configuration. Users manage their own account connections to Zoom.

With global authorization, the Salesforce admin connects Zoom to Momentum and manages the connection on behalf of all Momentum users. Zoom global authorization is available with both Microsoft 365 and Google Workspace, regardless of the authorization type. We recommend that the admin connect with a Zoom integration user who’s assigned the Admin role in Zoom, so the connection stays active no matter which Salesforce admin manages it. The Zoom account that authorizes global authorization can be linked to only one org.

With Zoom, the authorization scopes for both global and user level access allow meetings to match to calendar events, automatically enable recording, download recordings, and match users with calendar events. Global, or application-level authorization, has an additional scope, which is used to fetch the entire list of Zoom users to be matched with Salesforce users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Zoom User-Level OAuth Scopes">
            <caption>Zoom User-Level OAuth Scopes</caption>
            <colgroup>
              <col style="width:20%">
              <col style="width:40%">
              <col style="width:40%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e339">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e342">description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e345">Scope</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e339 ">Meetings</td>

                <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e342 ">Automatically enable recording</td>

                <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e345 ">meeting:update:meeting</td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e339 ">Meetings</td>

                <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e342 ">Match meetings to calendar events, decide which meetings to record</td>

                <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e345 ">
                  <p>meeting:read:meeting</p>
                  <p>meeting:read:past_meeting</p>
                  <p style="margin-bottom:0;">meeting:read:list_past_participants</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e339 ">Recording</td>

                <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e342 ">Download recordings from Zoom</td>

                <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e345 ">
                  <p>cloud_recording:read:list_user_recordings</p>
                  <p>cloud_recording:read:list_recording_files</p>
                  <p style="margin-bottom:0;">cloud_recording:read:recording</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e339 ">User</td>

                <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e342 ">Confirm Zoom is configured correctly for recording meetings</td>

                <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e345 ">
                  <p>user:update:settings</p>
                  <p>user:read:user</p>
                  <p style="margin-bottom:0;">user:read:settings</p>
                </td>

              </tr>

            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Zoom Application-Level OAuth Scopes">
            <caption>Zoom Application-Level OAuth Scopes</caption>
            <colgroup>
              <col style="width:20%">
              <col style="width:40%">
              <col style="width:40%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e447">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e450">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e453">Scope and Permission</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e447 ">Accounts &amp; Users</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e450 ">Confirm Zoom is configured correctly for recording meetings</td>

                <td data-label="Scope and Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e453 ">
                  <p>account:read:lock_settings:admin</p>
                  <p>account:read:settings:admin</p>
                  <p>user:update:settings:admin</p>
                  <p>user:read:settings:admin</p>
                  <p style="margin-bottom:0;">group:read:lock_settings:admin</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e447 ">Meetings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e450 ">Set auto-recording</td>

                <td data-label="Scope and Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e453 ">meeting:update:meeting:admin</td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e447 ">Meetings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e450 ">Match Zoom meetings with calendar events, decide which meetings to
                  record</td>

                <td data-label="Scope and Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e453 ">
                  <p>meeting:read:meeting:admin</p>
                  <p>meeting:read:past_meeting:admin</p>
                  <p style="margin-bottom:0;">meeting:read:list_past_participants:admin</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e447 ">Recording</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e450 ">Fetch and download recordings</td>

                <td data-label="Scope and Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e453 ">
                  <p>cloud_recording:read:list_user_recordings:admin</p>
                  <p>cloud_recording:read:list_recording_files:admin</p>
                  <p style="margin-bottom:0;">cloud_recording:read:recording:admin</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e447 ">User</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e450 ">Fetch user details and match Zoom users with Salesforce users</td>

                <td data-label="Scope and Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e453 ">
                  <p>user:read:user:admin</p>
                  <p style="margin-bottom:0;">user:read:list_users:admin</p>
                </td>

              </tr>
            </tbody>
          </table>

## Data Flow

After the activity provider is connected, Momentum subscribes to the provider's calendar events. For Microsoft, Momentum uses the Microsoft Graph API to detect when new emails or events arrive in a user’s account. These notifications trigger Momentum to retrieve the new item’s details. For Google, Momentum uses Gmail push notifications or periodic polling to detect new emails and the Google Calendar API for events.

If your company restricts outbound connections, make sure that the Momentum webhook endpoints are a part of the allowlist. Momentum uses specific endpoints to receive change notifications from Google. For a list of endpoint URLs, see [Network Connections](https://help.salesforce.com/s/articleView?id=sales.mci_authentication_parent.htm&release=264.0.0&type=5 "Whether you use Google Workspace or Microsoft 365, make sure these Salesforce inbound and outbound connections to Salesforce are allowed from your firewall. Adding these IP addresses to your allowlists ensures the successful and uninterrupted access to Momentum services and data.").

![This diagram illustrates the data flow between components of the Momentum infrastructure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_data_flow.png)

## Network Connections

Whether you use Google Workspace or Microsoft 365, make sure these Salesforce inbound and outbound connections to Salesforce are allowed from your firewall. Adding these IP addresses to your allowlists ensures the successful and uninterrupted access to Momentum services and data.

### Inbound Connections

Depending on how you set up Salesforce, it might be necessary to add other Salesforce IP addresses to your allowlist. See [Salesforce IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000003652&language=en_US&mode=1&type=1).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e653">If Your Salesforce Instance Is Outside of Europe or ANZ</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e656">If Your Salesforce Instance Is in Europe, the Middle East, and Africa
                  (EMEA)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e659">If Your Salesforce Instance Is in Australia and New Zealand (ANZ)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Your Salesforce Instance Is Outside of Europe or ANZ" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e653 ">
                  <ul>
                    <li>44.242.15.232</li>

                    <li>44.236.183.129</li>

                    <li>100.21.196.196</li>

                    <li>54.200.249.136</li>

                    <li>44.228.8.56</li>

                    <li>35.165.2.200</li>

                  </ul>
                </td>

                <td data-label="If Your Salesforce Instance Is in Europe, the Middle East, and Africa (EMEA)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e656 ">
                  <ul>
                    <li>18.158.21.76</li>

                    <li>3.76.67.243</li>

                    <li>18.158.241.92</li>

                    <li>3.76.75.66</li>

                    <li>52.57.103.81</li>

                    <li>3.72.121.255</li>

                  </ul>
                </td>

                <td data-label="If Your Salesforce Instance Is in Australia and New Zealand (ANZ)" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e659 ">
                  <ul>
                    <li>141.163.192.26</li>

                    <li>141.163.192.24</li>

                    <li>141.163.192.25</li>

                    <li>141.163.193.242</li>

                    <li>141.163.193.243</li>

                    <li>141.163.193.27</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

### Outbound Connections

If your company restricts outbound connections, allow access to these domains. To ensure uninterrupted service, add both sets of webhook endpoints to your allowlist.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e770">If Your Salesforce Instance Is Outside of Europe</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e773">If Your Salesforce Instance Is in Europe, the Middle East, and Africa
                  (EMEA)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147584e776">If Your Salesforce Instance Is in Australia and New Zealand (ANZ)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Your Salesforce Instance Is Outside of Europe" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e770 ">apiq-ms-gph-webhook-c01.apiq.sfdc-lywfpd.svc.sfdcfc.net</td>

                <td data-label="If Your Salesforce Instance Is in Europe, the Middle East, and Africa (EMEA)" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147584e773 ">apiq-ms-gph-webhook-c01.apiq.sfdc-yzvdd4.svc.sfdcfc.net</td>

                <td data-label="If Your Salesforce Instance Is in Australia and New Zealand (ANZ)" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147584e776 ">apiq-ms-gph-webhook-c01.apiq.sfdc-vwfla6.svc.sfdcfc.net</td>

              </tr>
              <tr class="">
                <td data-label="If Your Salesforce Instance Is Outside of Europe" class="slds-cell-wrap" style="vertical-align:top;" headers="d147584e770 ">apiq-ms-gph-webhook-c02.apiq.sfdc-lywfpd.svc.sfdcfc.net</td>

              </tr>
            </tbody>
          </table>

## Revocation

Admins can disconnect a user’s Momentum connection by removing the user from the Momentum configuration. Users can delete their accounts connected to Salesforce. Disconnecting an account revokes the token and stops data capture.

If you suspect any compromise, such as a token leak, you can revoke the OAuth token from the activity data provider. Learn how to [delete your settings and turn off Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_reset.htm&release=264.0.0&type=5 "To change the email and calendar account connected to Momentum, delete the settings and turn off Momentum. This option deletes all of your configurations, disconnects Zoom, stops event and email sync, and turns off Momentum. However, Einstein Generative AI remains on, and users retain their Momentum permission set assignments. You can’t undo this action."). For setups that have user level authorization, every user manages their own account connection. Users can [disconnect their accounts in their personal settings](https://help.salesforce.com/s/articleView?id=sales.mci_setup_your_account.htm&release=264.0.0&type=5 "Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility."). For setups with global authorization, the Salesforce admin manages the account connection on behalf of all Momentum users.