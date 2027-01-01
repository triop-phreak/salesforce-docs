---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d4f9145a09656332bc3cd095201196860e23ba67d2b3ed5814fbaecfae8b7bb
title: Salesforce Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_third_party_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e34512082efa72f1508ac7f90dd17237142af7492caeee98889006cfd56d624
description: Connect to an external Salesforce account. Perform tasks like syncing contacts or transferring opportunities. Use Salesforce as a data source (trigger) or a data target (action).
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Salesforce Connector

Connect to an external Salesforce account. Perform tasks like syncing contacts or transferring opportunities. Use Salesforce as a data source (trigger) or a data target (action).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

## Connections

To connect to a system, whether it's a data source or a data target, create a connection with that system's required credentials. You can connect to multiple systems within a flow and reuse each connection.

You can create connections in the [Integrations tab](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections.htm&release=264.0.0&type=5 "The Integrations tab includes a list of all the connections for your org.") or in Flow Builder.

**Standard Connection**

This system uses OAuth2BrowserFlow authentication.

OAuth2BrowserFlow authentication includes features that extend OAuth 2.0 protocol functionality and security.

This system requires this credential information for its [connections](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346338e105">FIELD</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346338e108">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d346338e105 ">Connection Name</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d346338e108 ">
              <p dir="ltr">Enter a unique connection name that helps you remember the details of this
                connection. After you create a connection, the system hides the credentials. You can reuse
                connections.</p>
              <p style="margin-bottom:0;" dir="ltr">Anyone with the Manage Integration Connections permission can see and use all
                connections in the org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d346338e105 ">URL</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d346338e108 ">
              <p>Enter the base URL of your org, not the Lightning redirected URL. For example, the
                <code>https://myOrg.my.salesforce.com</code> base URL corresponds to the
                <code>https://myOrg.lightning.force.com/lightning/page/home</code> Lightning
                redirected URL.
              </p>
              <p style="margin-bottom:0;">To check your domain name, go to Setup &gt; Settings &gt; Company Settings &gt; My Domain. Under
                My Domain Details, your domain name is in the Current My Domain URL field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d346338e105 ">Environment</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d346338e108 ">
              <p style="margin-bottom:0;">Select the environment type for the connection.</p>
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

## Triggers

A trigger initiates the flow when a specified event occurs. Triggers are important for automating business processes because they react to real-time data changes in various systems. For more information about triggers, refer to [Create a Flow with a Connector as a Trigger](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_trigger.htm&release=264.0.0&type=5 "To trigger a flow when a change happens in a third-party system, use an External System Change-Triggered flow. A poller checks for new records on a schedule and creates flow interviews when records are found. Create the flow from scratch or from a template.").

These Salesforce triggers are available in Flow Builder.

- On New Or Updated Record Trigger
- On New Record Trigger
- On Updated Record Trigger

These Salesforce objects are available for On New Or Updated Record Trigger, On New Record Trigger, and On Updated Record Trigger.

- Address
- Approval
- Asset
- Audience
- Campaign
- CampaignInfluence
- CampaignMember
- Contract
- ContractLineItem
- Customer
- Entitlement
- Event
- Expense
- Incident
- IncidentRelatedItem
- ItemGroup
- ItemReceipt
- Job
- JournalEntry
- KitItem
- Location
- NonInventoryPurchaseItem
- NonInventoryResaleItem
- NonInventorySaleItem
- Note
- Opportunity
- OtherChargePurchaseItem
- OtherChargeResaleItem
- OtherChargeSaleItem
- Partner
- Payment
- PaymentItem
- PhoneCall
- Pricebook2
- PricebookEntry
- Problem
- ProblemRelatedItem
- PurchaseOrder
- Quote
- QuoteLineItem
- Refund
- ReturnAuthorization
- ReturnOrder
- ReturnOrderLineItem
- SalesOrder
- Seller
- ServicePurchaseItem
- ServiceResaleItem
- ServiceSaleItem
- Shift
- Shipment
- ShipmentItem
- Solution
- Task
- TransferOrder
- User
- UserRole
- Vendor
- VendorBill
- WorkOrder
- WorkOrderLineItem

## Actions

An action performs a specific task or operation within a target system. Use actions to automate tasks across different systems without manual intervention, based on conditions set in the flow. For more information about actions, refer to [Create a Flow with a Connector as an Action](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&release=264.0.0&type=5 "To integrate your flow with an external system, add MuleSoft for Flow: Integration connectors as actions to all existing flow types. You can add connectors to flows that trigger external system changes, records, schedules, Data Cloud-triggered flows, or autolaunched flows.").

In Flow Builder, you can use both dynamic and static Salesforce actions. Dynamic Salesforce actions interact with all standard and custom objects and are compatible with custom fields but they don’t support picklist values. Customize static Salesforce actions by using labels or picklist values. These actions don't support custom fields.

These dynamic Salesforce actions are available in Flow Builder.

- Create Record
- Delete Record
- Get Record By Id
- Get Records
- Update Record
- Upsert Record

## Get Records Action

Query searchable objects from each connector by using custom filter logic in the MuleSoft for Flow: Integration Get Records action, which functions like the Salesforce Flow's [Get Records element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_get.htm&release=264.0.0&type=5 "The Get Records element finds all Salesforce or Marketing Object records that meet the filter and sort conditions and stores values from the retrieved records in variables. You can retrieve Salesforce standard and custom object records, or Marketing Object records, by using the Get Records element.").

The MuleSoft for Flow: Integration Get Records action:

- Defines queried object to ensure flexibility and adaptability across different data sources.
- Specifies available operators and enables the selection of fields, addition of conditions, and sorting of results.
- Defines the logical operator types.
- Includes other metadata to describe the operators available for each field when the available operators differ based on the object type.
- Runs the query request, processes the response, and formats the retrieved data accurately.
- Provides sorting options with custom logic and flexible record output.
- Limits the number of records returned to optimize performance and makes sure that you have access to the most relevant data.

These Salesforce objects are available for Create Record, Delete Record, Get Record By Id, Update Record, and Upsert Record.

- Address
- Approval
- Asset
- Audience
- Campaign
- CampaignInfluence
- CampaignMember
- Contract
- ContractLineItem
- Customer
- Entitlement
- Event
- Expense
- Incident
- IncidentRelatedItem
- ItemGroup
- ItemReceipt
- Job
- JournalEntry
- KitItem
- Location
- NonInventoryPurchaseItem
- NonInventoryResaleItem
- NonInventorySaleItem
- Note
- Opportunity
- OtherChargePurchaseItem
- OtherChargeResaleItem
- OtherChargeSaleItem
- Partner
- Payment
- PaymentItem
- PhoneCall
- Pricebook2
- PricebookEntry
- Problem
- ProblemRelatedItem
- PurchaseOrder
- Quote
- QuoteLineItem
- Refund
- ReturnAuthorization
- ReturnOrder
- ReturnOrderLineItem
- SalesOrder
- Seller
- ServicePurchaseItem
- ServiceResaleItem
- ServiceSaleItem
- Shift
- Shipment
- ShipmentItem
- Solution
- Task
- TransferOrder
- User
- UserRole
- Vendor
- VendorBill
- WorkOrder
- WorkOrderLineItem

These static Salesforce actions are available in Flow Builder.

- Create Account
- Create Case
- Create Case Comment
- Create Contact
- Create Lead
- Create Opportunity
- Create Opportunity Line Item
- Create Order
- Create Order Item
- Create Payment
- Create Price Book
- Create Price Book Entry
- Create Product
- Delete Account
- Delete Case
- Delete Case Comment
- Delete Contact
- Delete Lead
- Delete Opportunity
- Delete Opportunity Line Item
- Delete Order
- Delete Order Item
- Delete Payment
- Delete Price Book
- Delete Price Book Entry
- Delete Product
- Get Account By Id
- Get Case By Id
- Get Case Comment By Id
- Get Contact By Id
- Get Lead By Id
- Get Opportunity By Id
- Get Opportunity Line Item By Id
- Get Order By Id
- Get Order Item By Id
- Get Payment By Id
- Get Price Book By Id
- Get Price Book Entry By Id
- Get Product By Id
- Update Account
- Update Case
- Update Case Comment
- Update Contact
- Update Lead
- Update Opportunity
- Update Opportunity Line Item
- Update Order
- Update Order Item
- Update Payment
- Update Price Book
- Update Price Book Entry
- Update Product
- Upsert Account
- Upsert Case
- Upsert Case Comment
- Upsert Contact
- Upsert Lead
- Upsert Opportunity
- Upsert Opportunity Line Item
- Upsert Order
- Upsert Order Item
- Upsert Payment
- Upsert Price Book
- Upsert Price Book Entry
- Upsert Product

## Bulk Actions

These actions support bulks in Salesforce Connector.

- Create Account (Bulk)
- Create Case (Bulk)
- Create CaseComment (Bulk)
- Create Contact (Bulk)
- Create Lead (Bulk)
- Create Opportunity (Bulk)
- Create Order (Bulk)
- Create Payment (Bulk)
- Create Pricebook2 (Bulk)
- Create Product2 (Bulk)
- Update Account (Bulk)
- Update Case (Bulk)
- Update CaseComment (Bulk)
- Update Contact (Bulk)
- Update Lead (Bulk)
- Update Opportunity (Bulk)
- Update Order (Bulk)
- Update Payment (Bulk)
- Update Pricebook2 (Bulk)
- Update Product2 (Bulk)
- Upsert Account (Bulk)
- Upsert Case (Bulk)
- Upsert CaseComment (Bulk)
- Upsert Contact (Bulk)
- Upsert Lead (Bulk)
- Upsert Opportunity (Bulk)
- Upsert Order (Bulk)
- Upsert Payment (Bulk)
- Upsert Pricebook2 (Bulk)
- Upsert Product2 (Bulk)

## File Actions

With MuleSoft for Flow integration file actions, your flows can transfer, upload, and return external files up to 15 MB. The actions provide a file as a reusable object variable for subsequent flow actions, such as sending a file to an external system.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

Connector-driven file operations create files. Delete files after they’re no longer needed. Delete files after flow use by adding a Delete element to the flow, or manually delete files from the Files tab.

Salesforce Connector supports these file-based actions:

- Upload File to Salesforce
- Get File

## Polling Frequency

For Salesforce Connector triggers, provide a value for the Polling Frequency field. Select how often the flow checks for record changes. Background jobs can impact polling frequency.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

External System Change-Triggered flows use a poller to fetch records on the selected schedule.

**Polling Behavior and Deactivation**

- **Retries:** When polling fails, the flow tries again up to 3 consecutive times.
- **Automatic Deactivation:** Happens after the third consecutive poller failure. This behavior applies to poller-level failures (for example, authentication or connectivity), but doesn't apply to individual record-level failures.
- **Reactivation:** If poller failure deactivates the flow, resolve the underlying issue and reactivate the flow manually.

**Poller Limits and Exceptions**

- **Pre-execution Failures:** If the poller fails before execution starts, no fault path is available at the **Start** element.
- **Payload Limits:** A poll response that exceeds 128,000 characters (including data and metadata) exceeds the payload limit.

For full behavior details and limits, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5 "When establishing connections to external systems, keep these limitations in mind.").

Select a different polling frequency for each flow in your org. With a shorter frequency, the flow runs more often; however, a shorter frequency consumes more API calls. For example, if you have an order management flow, you require instantaneous updates. You can meet this requirement with a 5-minute polling interval (which is 288 API calls per day). In contrast, if your flow updates a pricing catalog, you require only hourly polling of the flow (which is 24 API calls per day).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip For more information about the API, see the external system's API documentation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

For information about specific limitations for connections and third-party connectors, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5 "When establishing connections to external systems, keep these limitations in mind.").