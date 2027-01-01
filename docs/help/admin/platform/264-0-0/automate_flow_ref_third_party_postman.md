---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d880bf69da9d2dbccfaf87cedb0f2ba2b2f0a65e338975c00c08e57bac368981
title: Postman Connector (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_third_party_postman.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_postman.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23222f40deab878d39633da20c862b6f384cb404cc8593e6493c9b53288169b1
description: Connect to an external Postman account. Perform tasks like managing collections or creating API documentation. Use Postman as a data target (action).
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Postman Connector (Beta)

Connect to an external Postman account. Perform tasks like managing collections or creating API documentation. Use Postman as a data target (action).

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This connector is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

## Connections

Connect to a source or target system by using its standard connection (if available) or an existing external named credential. You can connect to multiple systems within a flow and reuse each connection. You can create connections in the [Integrations tab](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections.htm&release=264.0.0&type=5 "The Integrations tab includes a list of all the connections for your org.") or in Flow Builder.

**Standard Connection**

This system uses ApiKey authentication.

ApiKey authentication connects to apps without explicitly defining a user. Add this key to all requests, and the cloud app identifies the origin of the request and completes the authorization.

This system requires this credential information for its [connections](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355710e125">FIELD</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355710e128">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d355710e125 ">Connection Name</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d355710e128 ">
              <p dir="ltr">Enter a unique connection name that helps you remember the details of this
                connection. Salesforce hides the credentials after you create the connection. Reuse
                connections as needed.</p>
              <p style="margin-bottom:0;" dir="ltr">Anyone with the Manage Integration Connections permission can see and use all
                connections in the org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d355710e125 ">ApiKey</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d355710e128 ">
              <p style="margin-bottom:0;">Enter the API key to use to authenticate the requests.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d355710e125 ">URL</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d355710e128 ">
              <p style="margin-bottom:0;">Enter the URL of your instance.</p>
            </td>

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To comply with [Federal Information Processing Standards (FIPS)](https://help.salesforce.com/s/articleView?id=ind.government_cloud_encryption_and_compliance.htm&language=en_US) standards, [Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_overview.htm&language=en_US) doesn't support OAuth 2.0 authentication for this connector. Create or use an existing [named credential](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5 "Select a named credential from Setup to use for your external system connections.") for authentication instead.

## Actions

An action performs a specific task or operation within a target system. Use actions to automate tasks across different systems without manual intervention, based on conditions set in the flow. For more information about actions, refer to [Create a Flow with a Connector as an Action](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&release=264.0.0&type=5 "To integrate your flow with an external system, add MuleSoft for Flow: Integration connectors as actions to all existing flow types. You can add connectors to flows that trigger external system changes, records, schedules, Data Cloud-triggered flows, or autolaunched flows.").

These Postman actions are available in Flow Builder.

- Async Merge Pull Collection Fork
- Async Merge Pull Collection Task Status
- Create Api
- Create Api Collection Comment
- Create Api Comment
- Create Api Schema
- Create Collection Comment
- Create Collection Folder
- Create Collection Fork
- Create Collection Pull Request
- Create Collection Request
- Create Collection Response
- Create Environment
- Create Folder Comment
- Create Mock
- Create Mock Server Response
- Create Monitor
- Create Request Comment
- Create Response Comment
- Create Scim Group
- Create Scim User
- Create Spec File
- Create Update Api Schema File
- Create Webhook
- Create Workspace
- Delete Api
- Delete Api Collection Comment
- Delete Api Comment
- Delete Api Schema File
- Delete Api Version
- Delete Collection
- Delete Collection Access Key
- Delete Collection Comment
- Delete Collection Folder
- Delete Collection Request
- Delete Collection Response
- Delete Environment
- Delete Folder Comment
- Delete Mock
- Delete Mock Server Response
- Delete Monitor
- Delete Pan Element Or Folder
- Delete Request Comment
- Delete Response Comment
- Delete Scim Group
- Delete Spec
- Delete Spec File
- Delete Workspace
- Detected Secrets Queries
- Duplicate Collection
- Fork Environment
- Generate Collection
- Generate Spec From Collection
- Generate Tool
- Get Account Invoices
- Get Accounts
- Get All Elements And Folders
- Get All Pan Add Element Requests
- Get All Specs
- Get All Workspace Roles
- Get Api Collection
- Get Api Collection Comments
- Get Api Comments
- Get Api Schema File Contents
- Get Api Schema Files
- Get Api Tags
- Get Api Version
- Get Api Versions
- Get Apis
- Get Audit Logs
- Get Authenticated User
- Get Collection Access Keys
- Get Collection Comments
- Get Collection Folder
- Get Collection Forks
- Get Collection Pull Requests
- Get Collection Request
- Get Collection Response
- Get Collection Roles
- Get Collection Tags
- Get Collection Updates Tasks
- Get Collections
- Get Collections Forked By User
- Get Detected Secrets Locations
- Get Duplicate Collection Task Status
- Get Environment
- Get Environment Forks
- Get Environments
- Get Folder Comments
- Get Generated Collection Specs
- Get Group
- Get Groups
- Get Mock
- Get Mock Call Logs
- Get Mock Server Response
- Get Mock Server Responses
- Get Mocks
- Get Monitor
- Get Monitors
- Get Pull Request
- Get Request Comments
- Get Response Comments
- Get Runner Instances
- Get Runner Metrics
- Get Scim Group Resource
- Get Scim Group Resources
- Get Scim Resource Types
- Get Scim Service Provider Config
- Get Scim User Resource
- Get Scim User Resources
- Get Secret Types
- Get Source Collection Status
- Get Spec
- Get Spec Collections
- Get Spec File
- Get Spec Files
- Get Status Of An Async Api Task
- Get Tagged Entities
- Get Team User
- Get Team Users
- Get Workspace
- Get Workspace Activity Feed
- Get Workspace Global Variables
- Get Workspace Roles
- Get Workspace Tags
- Get Workspaces
- Merge Collection Fork
- Merge Environment Fork
- Patch Collection
- Publish Documentation
- Publish Mock
- Pull Collection Changes
- Pull Environment
- Put Environment
- Resolve Comment Thread
- Respond Pan Element Add Request
- Review Pull Request
- Run Monitor
- Schema Security Validation
- Scim Update Group
- Sync Collection With Schema
- Sync Collection With Spec
- Sync Spec With Collection
- Transfer Collection Folders
- Transfer Collection Requests
- Transfer Collection Responses
- Transfer Workspace Element
- Transform Collection To Open Api
- Unpublish Documentation
- Unpublish Mock
- Update Api
- Update Api Collection Comment
- Update Api Comment
- Update Api Tags
- Update Api Version
- Update Collection Comment
- Update Collection Folder
- Update Collection Request
- Update Collection Response
- Update Collection Roles
- Update Collection Tags
- Update Detected Secret Resolutions
- Update Folder Comment
- Update Mock
- Update Mock Server Response
- Update Monitor
- Update Pull Request
- Update Request Comment
- Update Response Comment
- Update Scim User
- Update Spec File
- Update Spec Properties
- Update Spec Sync Options
- Update Workspace
- Update Workspace Global Variables
- Update Workspace Roles
- Update Workspace Tags

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip For more information about the API, see the external system's API documentation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

For information about specific limitations for connections and third-party connectors, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5 "When establishing connections to external systems, keep these limitations in mind.").