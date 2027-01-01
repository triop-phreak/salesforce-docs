---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b692b0bd4b46e053931a5fcb2e2f0c8736a362724365da2b4d2f5534bfe3acf8
title: Manage Your Files Connect External Data Source Authentication Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_connect_cred.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_connect_cred.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da28a9bf057b513dbca3f7a878dd39faed4787a4a2119271f47b823ebf97bdd9
description: You or your Salesforce admin can use Files Connect to set up and manage your authentication settings for external data sources. With valid authentication settings, you can access files from external systems right from Salesforce.
products:
  - Experiences
release: "264"
---
# Manage Your Files Connect External Data Source Authentication Credentials

You or your Salesforce admin can use Files Connect to set up and manage your authentication settings for external data sources. With valid authentication settings, you can access files from external systems right from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Files Connect for cloud-based external data sources is available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47982e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47982e73 ">To access cloud-based data sources like SharePoint Online:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47982e73 ">Files Connect Cloud</td>

          </tr>
        </tbody>
      </table>

Your admin defines external systems in external data sources and named credentials. Before you begin, your administrator:

- Sets up the external data source or named credential to use per-user authentication.
- Grants you access to the external data source or named credential.
- Tells you the authentication settings to enter.

If you don’t see the expected settings or options, ask your admin for help.

1. From My Settings, enter Authentication in the Quick Find box, then select **Authentication Settings for External Systems**.
2. To set up a new connection, click **New**. To modify an existing external data source, click **Edit**.
3. From the External System Definition menu, select “External Data Source.”
4. From the External Data Source menu, select a data source that your administrator created.
5. Set the options for the authentication protocol required by Box, Google Drive, SharePoint Online, or OneDrive for Business.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Authentication Protocol</samp>
              </td>
              <td class="slds-cell-wrap">Choose <strong class="uicontrol">OAuth 2.0</strong></td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Authentication Provider</samp>
              </td>
              <td class="slds-cell-wrap">Choose the provider that your administrator created for this data source</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Scope</samp>
              </td>
              <td class="slds-cell-wrap">Leave blank</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Start Authentication Flow on Save</samp>
              </td>
              <td class="slds-cell-wrap">Select to immediately verify your login credentials with the external data
                source.<p>When you click <strong class="uicontrol">Save</strong>, the external system prompts you to
                  log in. After successful login, the external system grants you an OAuth token for
                  accessing its data from this org.</p>
                <p>Redo the OAuth flow when you need a new
                  token—for example, when the token expires—or if you edit the Scope or
                  Authentication Provider fields.</p>
              </td>
            </tr>
          </tbody></table>
6. Click **Save**.