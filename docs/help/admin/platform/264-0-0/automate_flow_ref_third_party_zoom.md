---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f94e32438737fe61044347bd228d06f820b51c6ee74dde3bd05a4ffd980a109
title: Zoom Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_third_party_zoom.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_zoom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f3e3857641754401bf57f8ac3955ccef209a7ca98540e9710e75f582b92b85
description: Connect to an external Zoom account. Perform tasks like creating webinars or adding registrants. Use Zoom as a data target (action).
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Zoom Connector

Connect to an external Zoom account. Perform tasks like creating webinars or adding registrants. Use Zoom as a data target (action).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

## Before You Begin

To connect to Zoom, you must have a licensed Zoom account and Salesforce org.

## Adding the App

1. Open the Automation app and select the **Integrations** tab.
2. Click **New Connection**, select Zoom, and then click **Create Connection**.
3. Complete the connection information and authentication details.
    
    To connect to a system, whether it’s a data source or a data target, you must create a connection with that system’s required credentials. You can connect to multiple systems within a flow and reuse each connection. You can create connections in the [Integrations tab](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections.htm&release=264.0.0&type=5 "The Integrations tab includes a list of all the connections for your org.") or in Flow Builder.
    
    **Standard Connection**
    
    This system uses OAuth2BrowserFlow authentication.
    
    OAuth2BrowserFlow authentication includes add-on authentication features that provide additional functionality and security to the OAuth 2.0 protocol.
    
    This system requires this credential information for its [connections](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304147e131">FIELD</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304147e134">DESCRIPTION</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d304147e131 ">Connection Name</td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d304147e134 ">
                  <p dir="ltr">Enter a unique connection name that helps you remember the details of this
                    connection. The credentials are hidden after you create the connection. You can reuse
                    connections.</p>
                  <p style="margin-bottom:0;" dir="ltr">Anyone with the Manage Integration Connections permission can see and use all
                    connections in the org.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d304147e131 ">URL</td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d304147e134 ">
                  <p style="margin-bottom:0;">Enter the URL of your instance.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d304147e131 ">Environment</td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d304147e134 ">Select the environment type for the connection.</td>

              </tr>
            </tbody>
          </table>
    
    **Named Credential Connection**
    
    Select a pre-existing named credential from Setup to use for your external system connections.
    
    Before connecting to your external system with a named credential, first create or use an existing authenticated [named credential and external credential that is enabled for your users.](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&type=5&language=en_US)
    
    To ensure a successful [connection](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5 "Select a named credential from Setup to use for your external system connections.") for use in a flow, use only one principal for each named credential.
    
    - Use the same name for the named credential and its related objects, such as the external credential and external authentication identity providers. Labels for these objects can differ.
    - Assign the user creating the connection the required user permission for the principal. Without this permission, the connection test fails and the connection remains inactive.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)
    
    Important
    
    When you create a connection with an existing named credential, note these behaviors:
    
    - Manage the named credential’s read-only details in Setup, not the Integrations tab. On the Integrations tab, you can only edit the connection's Connection Name and Description.
    - Perform reconnections for the named credential in Setup. The Reconnect button isn’t visible on the Details page.
    - Delete associated named credentials in Setup. Deleting a connection doesn't remove the credential.
4. Click **Create**. This prompts an authorization screen to appear, which shows a list of scopes for which to authorize the user.
5. Click **Allow**. This creates a connection.

For more information, including testing and troubleshooting, see [Connect to an External System](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&type=5&language=en_US).

## Usage

An action performs a specific task or operation within a target system. Use actions to automate tasks across different systems without manual intervention, based on conditions set in the flow. For more information about actions, refer to [Create a Flow with a Connector as an Action](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&release=264.0.0&type=5 "To integrate your flow with an external system, add MuleSoft for Flow: Integration connectors as actions to all existing flow types. You can add connectors to flows that trigger external system changes, records, schedules, Data Cloud-triggered flows, or autolaunched flows.").

1. In the Automation app, select the **Flows** tab, and then click **New**.
2. Select a flow type, such as Autolaunched Flow (No Trigger).
3. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png) and then select **Action.**
4. In the Search Actions panel, select **Connectors**.
5. Select Zoom and choose from its actions. These Zoom actions are available in Flow Builder.
    
    |   |
    | --- |
    | Meeting: Create, Delete, Get, Update |
    | Meeting Registrant: Add, Delete, Get, List, Update status |
    | Webinar: Create, Delete, Get, Update |
    | Webinar Registrant: Add, Delete, Get, List, Update status |
    | Reports (Meeting & Webinar): Get detail, participant, poll, Q&A, survey reports |
    | Cloud Recording: Create registrant, Get recording, Update registrant status |
    
     
    | Scope | Action |
    | --- | --- |
    | `meeting:write:meeting:admin` | Create a meeting for a user |
    | `webinar:write:webinar:admin` | Create a webinar for a user |
    | `meeting:read:meeting:admin` | View a meeting |
    | `meeting:update:meeting:admin` | Update a meeting |
    | `meeting:delete:meeting:admin` | Delete a meeting |
    | `webinar:read:webinar:admin` | View a webinar |
    | `webinar:update:webinar:admin` | Update a webinar |
    | `webinar:delete:webinar:admin` | Delete a webinar |
    | `meeting:write:registrant:admin` | Add a registrant to a meeting |
    | `meeting:read:registrant:admin` | View a meeting's registrant |
    | `report:read:cloud_recording:admin` | View cloud recording usage reports |
    | `meeting:delete:registrant:admin` | Remove a meeting's registrant |
    | `webinar:write:registrant:admin` | Add a registrant to a webinar |
    | `webinar:read:registrant:admin` | View a webinar's registrant |
    | `webinar:update:registrant_status:admin` | Update a webinar registrant's registration status |
    | `webinar:delete:registrant:admin` | Remove a webinar's registrant |
    | `report:read:meeting:admin` | View meeting details report |
    | `report:read:list_meeting_participants:admin` | View meeting participant report |
    | `report:read:list_meeting_polls:admin` | View meeting polls report |
    | `report:read:meeting_qna:admin` | View a meeting's Q&A report |
    | `report:read:meeting_survey:admin` | View meetings survey report |
    | `report:read:webinar:admin` | View webinar detail reports |
    | `report:read:list_webinar_participants:admin` | View webinar participant reports |
    | `report:read:list_webinar_polls:admin` | View webinar poll reports |
    | `report:read:webinar_qna:admin` | View a webinar's Q&A reports |
    | `report:read:webinar_survey:admin` | View webinar survey reports |
    | `meeting:read:list_registrants:admin` | View a meeting's registrants |
    | `webinar:read:list_registrants:admin` | View a webinar's registrants |
    | `meeting:update:registrant:status:admin` | Update a meeting registrant's registration status |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip For more information about the API, see the external system's API documentation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

For information about specific limitations for connections and third-party connectors, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5 "When establishing connections to external systems, keep these limitations in mind.").

## Removing the App

1. Open and sign in to [Zoom App Marketplace](https://marketplace.zoom.us/).
2. In the top right corner, click **Manage**.
3. On the left side of the page, click **Added Apps**. A list of all apps added by you is displayed.
4. Identify the app to be removed, then click **Remove**. A **Remove App** window appears.
5. (Optional) Click the drop-down menu to choose the reason for removing this app.
6. Click **Remove** to confirm the removal of this app.

To stop using Zoom Connector in your flow, you can deactivate the flow. For more information, see [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US). You can also delete the Zoom connection. For more information, including implications, see [Connect to an External System](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&type=5&language=en_US).