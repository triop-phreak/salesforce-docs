---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47a73567e3eae33f242e1e975e23dd1678ff9a591161bfcb60344cf8e7910482
title: Make Google Workspace Apps Searchable in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-search-data/agentforce-coworker-google-make-searchable-fed-search.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-google-make-searchable-fed-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac76638feaf4d01e6c821082832e2dfb599b226edf3f9be456b0926ee1894154
products:
  - Agentforce
---
# Make Google Workspace Apps Searchable in Agentforce Coworker

Connect Google Drive, Gmail, and Google Calendar as federated data sources so your users can search them in Agentforce Coworker.

Unlike Data 360 Google connectors, federated search queries your Google Workspace in real time, with no data ingestion required. After the admin setup is complete, users can search accessible Google Drive files, Gmail messages, and Google Calendar events from the Salesforce global search bar.


| REQUIRED EDITIONS, ROLES, AND PERMISSIONS |                                                                                                                                                     |
| :---------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in:                             | Enterprise, Unlimited, and Agentforce 1 Editions                                                                                                    |
| To configure federated search sources:    | Salesforce Admin Role and Agentforce Coworker Admin Permission Set                                                                                  |
| To use Agentforce Coworker:               | Agentforce Coworker User Permission Set Group. Admins grant user access via Manage Users in Coworker Setup (recommended) or the main Setup menu. |

## Before You Begin

- Make sure [Agentforce Coworker is turned on](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html).
- Make sure you’ve [given users access to Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-manage-user-access.html).

## Phase 1: Prepare Your Google OAuth

1. Go to your [Google Cloud Console](https://cloud.google.com/cloud-console).
2. [Create or choose an existing Google Cloud project](https://developers.google.com/workspace/guides/create-project#project).
3. [Enable the Google Drive, Google Calendar, and Gmail APIs](https://developers.google.com/workspace/guides/enable-apis) for your project.
4. [Create a Google OAuth 2.0 client ID and secret](https://support.google.com/cloud/answer/15549257?hl=en#:~:text=Client%20ID%20and%20Client%20Secret).
   - For Audience Type, select **Internal**.
   - For Application Type, select **Web Application**.
   - Keep the **Client ID** and **Client Secret** handy.

## Phase 2: Add Google Workspace Apps as Data Sources

1. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-open-setup-page.md).
2. Under Manage Data, click **Add Data Source**.

![Image shows the Manage Data section with the Add Data Source button](https://developer.salesforce.com/media/agentforce-coworker-images/af-coworker-admin-add-data-source-button-2026-09-24.png)

3. Select a Google app.
   **note:** Searchable fields and result settings for Google apps are preconfigured and unchangeable.
4. Click **Next**.
5. Enter your Google Cloud Console **Client ID** and **Client Secret**.
6. Copy the displayed callback URL for the next section.
7. Click **Next**.
8. Name your data source.
9. Click **Save**.
10. Repeat steps 2–9 for each additional Google app.

## Phase 3: Add the Callback URL in Google Cloud

The callback URL is the same for all Google apps, so you only need to do these steps once.

1. Go back to your Google Cloud Console. Make sure you’re in the correct project.
2. In the left navigation, go to **APIs & Services** and then **Credentials**.
3. Add the callback URL as an **Authorized Redirect URI**.
4. Click **Save**.

## Phase 4: Connect to Your Google Account

After you enable Google Workspace search for the org (Phases 1 through 3), all users, including admins, connect to their individual Google Account.

To do that, follow the steps in [Connect Your Google Account to Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-google-connect-account.html).
