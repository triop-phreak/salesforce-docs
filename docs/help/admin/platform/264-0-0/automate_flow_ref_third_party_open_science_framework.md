---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a6b51030e96425147e33b2c43a6eca15a83b472cea5d2def0d79051121f85c5
title: Open Science Framework (OSF) Connector (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_third_party_open_science_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_open_science_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed83bbbf2cecc6bdc5c3d2aa335f28d2077f39dd2fbaa30da7de911e76ce50b6
description: Connect to an external Open Science Framework (OSF) account. Perform tasks like managing nodes or listing registrations. Use Open Science Framework (OSF) as a data target (action).
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Open Science Framework (OSF) Connector (Beta)

Connect to an external Open Science Framework (OSF) account. Perform tasks like managing nodes or listing registrations. Use Open Science Framework (OSF) as a data target (action).

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This connector is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

## Connections

Connect to a source or target system by using its standard connection (if available) or an existing external named credential. You can connect to multiple systems within a flow and reuse each connection. You can create connections in the [Integrations tab](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections.htm&release=264.0.0&type=5 "The Integrations tab includes a list of all the connections for your org.") or in Flow Builder.

**Standard Connection**

This system uses Bearer authentication.

Bearer authentication sends a header named Authorization with a value of Bearer and a token with every request.

This system requires this credential information for its [connections](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206935e125">FIELD</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206935e128">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d206935e125 ">Connection Name</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d206935e128 ">
              <p dir="ltr">Enter a unique connection name that helps you remember the details of this
                connection. Salesforce hides the credentials after you create the connection. Reuse
                connections as needed.</p>
              <p style="margin-bottom:0;" dir="ltr">Anyone with the Manage Integration Connections permission can see and use all
                connections in the org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d206935e125 ">Token</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d206935e128 ">
              <p style="margin-bottom:0;">Enter the bearer token to use to authenticate the requests. For information about how to
                create the bearer token, refer to the external system's documentation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d206935e125 ">URL</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d206935e128 ">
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

These Open Science Framework (OSF) actions are available in Flow Builder.

- DELETE /draft\_registrations/{draft\_id}/
- GET /draft\_registrations/{draft\_id}/
- GET /draft\_registrations/{draft\_id}/institutions/
- GET /schema\_responses/{schema\_response\_id}/actions/{schema\_response\_action\_id}
- GET /schema\_responses/{schema\_response\_id}/schema\_blocks/{schema\_response\_block\_id}
- Users\_addon\_accounts\_list
- Users\_addon\_accounts\_read
- addons\_list
- base\_read
- citations\_styles\_list
- citations\_styles\_read
- collections\_delete
- collections\_detail
- collections\_list
- collections\_metadata\_delete
- comments\_delete
- comments\_read
- draft\_registrations\_create
- draft\_registrations\_read
- files\_detail
- files\_version\_detail
- files\_versions
- institutions\_detail
- institutions\_list
- institutions\_node\_list
- institutions\_users\_list
- license\_list
- licenses\_read
- logs\_actions
- logs\_read
- nodes\_addon\_read
- nodes\_addons\_folders\_list
- nodes\_addons\_list
- nodes\_children\_list
- nodes\_citation\_list
- nodes\_citation\_read
- nodes\_comments\_list
- nodes\_contributors\_delete
- nodes\_contributors\_list
- nodes\_contributors\_read
- nodes\_delete
- nodes\_draft\_registrations\_delete
- nodes\_draft\_registrations\_list
- nodes\_draft\_registrations\_read
- nodes\_draft\_registrations\_subjects
- nodes\_files\_list
- nodes\_files\_read
- nodes\_forks\_list
- nodes\_identifiers\_list
- nodes\_institutions\_list
- nodes\_linked\_nodes\_list
- nodes\_list
- nodes\_logs\_list
- nodes\_preprints\_list
- nodes\_providers\_list
- nodes\_providers\_read
- nodes\_read
- nodes\_registrations\_list
- nodes\_view\_only\_links\_list
- nodes\_view\_only\_links\_read
- nodes\_wikis\_list
- preprint\_provider\_detail
- preprint\_provider\_licenses\_list
- preprint\_provider\_list
- preprint\_provider\_taxonomies\_list
- preprint\_providers\_preprints\_list
- preprints\_bibliographic\_contributors\_list
- preprints\_citation\_list
- preprints\_citation\_read
- preprints\_contributors\_list
- preprints\_list
- preprints\_read
- registration\_schema\_read
- registration\_schemas\_list
- registrations\_children\_list
- registrations\_citation\_read
- registrations\_citations\_list
- registrations\_comments\_list
- registrations\_contributors\_list
- registrations\_contributors\_read
- registrations\_files\_list
- registrations\_files\_read
- registrations\_forks\_list
- registrations\_identifiers\_list
- registrations\_institutions\_list
- registrations\_linked\_nodes\_list
- registrations\_list
- registrations\_logs\_list
- registrations\_providers\_list
- registrations\_read
- registrations\_view\_only\_links\_list
- registrations\_view\_only\_links\_read
- registrations\_wikis\_list
- schema\_response\_action\_read
- schema\_response\_blocks\_read
- schema\_response\_delete
- taxonomies\_list
- taxonomies\_read
- users\_addons\_list
- users\_addons\_read
- users\_institutions\_list
- users\_list
- users\_nodes\_list
- users\_preprints\_list
- users\_read
- view\_only\_links\_node\_list
- view\_only\_links\_read
- wiki\_read

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip For more information about the API, see the external system's API documentation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

For information about specific limitations for connections and third-party connectors, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5 "When establishing connections to external systems, keep these limitations in mind.").