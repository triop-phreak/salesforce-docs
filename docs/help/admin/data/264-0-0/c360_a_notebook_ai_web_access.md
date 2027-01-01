---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95f37e7f05ea07a8fdb8479da87c2c9c8e9e5bdb7a602bdf7797c19004d003ba
title: Enable Notebook AI Web Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_notebook_ai_web_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_notebook_ai_web_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a31214a0544cdb22461d5d0e06b91330647b91ee32fb90e4ba7e9417f6b3f6cd
description: Give enterprise users access to Data 360 Notebook AI web application. Authorize the Notebook AI web application to connect to your Salesforce org and allow users to log in to the application from the web.
products:
  - Data 360
release: "264"
---
# Enable Notebook AI Web Access

Give enterprise users access to Data 360 Notebook AI web application. Authorize the Notebook AI web application to connect to your Salesforce org and allow users to log in to the application from the web.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d226239e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226239e62 ">To enable access to Notebook AI Web application for users</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226239e62 ">System admin profile</td>

          </tr>
        </tbody>
      </table>

Enable users access to Notebook AI in Data 360. For more information see, [Enable Notebook AI User Access](https://help.salesforce.com/s/articleView?id=data.c360_a_notebook_ai_custom_user_perm.htm&type=5&language=en_US)

## Set User Profile Permissions

1. From **Setup**, in the **Quick Find** box, enter Profiles.
2. Select the profile your users are assigned to.
3. Under Administrative Permissions, select API Enabled.

## Enable Notebook AI to Securely Connect with your Salesforce Org

1. From **Setup**, in the **Quick Find** box, enter CORS.
2. Select CORS.
    
    This page lists URL patterns allowed for cross-origin resource sharing (CORS).
3. Click **New** to add a new URL pattern in the Allowed Origins List.
4. Enter https://notebookai.salesforce.com in the **Origin URL Pattern** box and save your settings.
5. Approve the Notebook AI connected app.
    1. Go to the applications's login page, [notebookai.salesforce.com.](https://notebookai.salesforce.com).
    2. Log in using your system administrator credentials.
    3. To give access to the application, Click **Allow** .
        
        This initial login makes the application visible in your org's setup menu so you can install it.

## Install the Notebook AI Application in Your Salesforce Org

1. From **Setup**, in the **Quick Find** box, enter Connected Apps Oauth Usage and select it.
2. Find NotebookAIConnectedApp in the list and install it.
3. Review policies and continue to install the application.