---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74753ff0597773f37d204379fdcdc105a225e106a6827f960617d2fe44e1b05a
title: Personas and Permissions Sets for Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_permissions_for_quote_and_order_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_permissions_for_quote_and_order_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eb66570898e2cf4396c5b54cad25b34fe45ac2fb395ba43fcdf13f86692675e
description: Transaction Management offers specific permission sets for different users involved in creating and managing sales transactions.
products:
  - Revenue Cloud
release: "264"
---
# Personas and Permissions Sets for Transaction Management

Transaction Management offers specific permission sets for different users involved in creating and managing sales transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

This topic covers Transaction Management permission sets for admins and internal users. For Partner Community user permission sets in Revenue Cloud, see [Give Partner Community and Customer Community Users Access to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_tasks_available_to_partners_and_customers_experience_cloud.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- Assign permission sets to users before they create quotes or orders. If a user creates a quote without the required permissions, the system permanently assigns a non-Revenue Cloud pricing type to the quote. Adding the correct permissions after creating the quote doesn't change the pricing type. The user must create a new quote after receiving the correct permissions.
- Without the Context Service Runtime permission set and permission set license, users can't read or write context definitions or map attributes across transactions, even if basic quoting works initially. Assign both to all users who work with quoting, pricing, or order submission.

## Create Users and Profiles

To begin, create users for Transaction Management and assign them an appropriate profile and permission sets. Remember that users can have only one profile, but can have multiple permission sets assigned to them.

## Transaction Management Personas

Multiple users who work in various capacities within an organization can use and manage Transaction Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e110">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e113">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e110 ">Transaction Management Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e113 ">
              <p>The admins perform these tasks.</p>
              <ul>
                <li>Enable Quote and Order Capture.</li>

                <li>Customize page layouts.</li>

                <li>Customize components in Lightning App Builder.</li>

                <li>Configures context definitions </li>

                <li>Enable features.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e110 ">Sales Rep</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e113 ">Sales reps browse catalogs, create quotes, adds assets to quotes, and place
              orders.</td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e110 ">Sales Operations Rep</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e113 ">Assetizes orders and amends, renews, and cancels assets or orders using Asset
              Lifecycle Management, and manages usage summaries.</td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e110 ">Partner Community User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e113 ">External partner users who create quotes and convert quotes to orders via
              Experience Cloud (requires Partner-specific order creation permissions and
              Application Usage Assignment access).</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Non-admin users may encounter a FieldUndefined error (RelatedRevenueTransactionErrorLogs) when accessing quote line items if they lack field-level access. Ensure Field-Level Security is granted on transaction error log and line item fields.. For troubleshooting steps, see [Non-Admin Users Error Accessing Quote Line Items](https://help.salesforce.com/s/articleView?id=004518577&type=1&language=en_US).

## Transaction Management Permission Sets and Licenses

Manage sales transactions securely by assigning permission sets tied to the Revenue Cloud User permission set license (PSL).

## Core Persona Assignment

All Internal Personas (Admins, Sales Reps, and Sales Operations Reps)

Assign all core runtime, pricing, order, and lifecycle permission sets so users can seamlessly collaborate across quoting, ordering, and asset management without encountering cross-functional permission gaps, restricting specific actions through object permissions, field-level security, or page layouts where needed.

Transaction Management Admins

In addition to the core permission sets below, assign your organization's standard System Administrator profile or Revenue Cloud or Quote and Order Capture Admin permission sets to grant full setup, Context Definition configuration, and Lightning App Builder access.

  
| Functional Area | Permission Set (PS) or License (PSL) | Description |
| --- | --- | --- |
| Core Access and Context | Revenue Cloud User (PSL) | Provides core access to product configuration, quotes, orders, and asset lifecycle management. |
| Core Access and Context | Context Service Runtime (PS and PSL) | Allows reading and writing context definitions and mapping attributes across quotes, orders, and assets. Required for all users. |
| Catalog and Configuration | ProductAndPriceConfiguration API | Allows users to configure products, bundles, and attributes within the Sales Transaction Line Editor. |
| Catalog and Configuration | ProductImport API | Allows bulk importing and updating of product catalog and pricing data. |
| Pricing and Tax | Calculate Prices API | Grants runtime access to execute pricing procedures and calculate transaction prices. |
| Pricing and Tax | Calculate Taxes API | Grants runtime access to invoke tax calculation engines on quotes and orders. |
| Pricing and Tax | Price and Tax Calculation for Quoting | Enables end-to-end price and tax calculation specifically during the quoting workflow. |
| Order and Contract Capture | Create Orders from Quotes _(Internal or Partner)_ | Enables converting approved quotes into orders. Use the Partner equivalent for Experience Cloud users. |
| Order and Contract Capture | PlaceOrder API | Allows users to submit, validate, and place orders through the Transaction Management APIs. |
| Order and Contract Capture | CreateContract API | Enables generating contracts directly from orders or quotes. |
| Asset Lifecycle Management | Access Lifecycle-Managed Assets | Grants access to view and interact with lifecycle-managed assets. Pair with explicit create, read, edit, and delete object permissions and field-level security. |
| Asset Lifecycle Management | Assetize Order | Allows users to convert fulfilled order line items into tracked, lifecycle-managed assets. |
| Asset Lifecycle Management | InitiateAmendment API | Enables modifying active assets and contracts through amendment quotes and orders. |
| Asset Lifecycle Management | Initiate Renewal API | Enables generating renewal quotes, opportunities, and orders for expiring assets. |
| Asset Lifecycle Management | InitiateCancellation API | Enables terminating active assets and contracts and calculating cancellation adjustments. |
| Document Generation | Document Builder User | Allows users to generate and preview quote and order documents using Document Builder templates. |

## Minimum Object and Field Permissions by Action

Feature permission sets don't automatically grant object permissions or field-level security on underlying lifecycle and transaction objects. Review the minimum permissions required to audit profiles and custom permission sets for each core action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e472">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e475">Required Permission Sets and Licenses</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e478">Required Object Permissions and Field-Level Security</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Order Creation (Create Order from Quote)</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>Create Orders from Quotes (or Partner equivalent)</li>

                <li>PlaceOrder API</li>

                <li>Context Service Runtime</li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Order</li>

                    <li>Order Item (Create, Read, Edit)</li>

                    <li>Application Usage Assignment (Read/Create)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Order.OriginalActionType (Read/Edit)</li>

                    <li>Quote and QuoteLineItem mapped fields</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Add Assets to Quote (Sales Transaction Line Editor)</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>Context Service Runtime<p>ProductAndPriceConfiguration API</p>
                </li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Asset</li>

                    <li>Asset State Period</li>

                    <li>Asset Action</li>

                    <li>Asset Relationship (Read)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Read access on all Asset fields referenced by the Transaction Line Editor
                      and Context Definition</li>

                    <li>AssetRelationship.RelatedAssetRole (Read)</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Assetization</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>Assetize Order</li>

                <li>Access Lifecycle-Managed Assets</li>

                <li>Context Service Runtime</li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Asset</li>

                    <li>Asset Action</li>

                    <li>Asset Action Source</li>

                    <li>Asset State Period (Create, Read, Edit)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Read and Edit on custom and standard fields on Asset Action and Asset
                      State Period.</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Amend Asset / Contract</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>InitiateAmendment API</li>

                <li>Access Lifecycle-Managed Assets</li>

                <li>Calculate Prices API &amp; Calculate Taxes API</li>

                <li>Context Service Runtime</li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Asset</li>

                    <li>Asset Action</li>

                    <li>Asset State Period</li>

                    <li>Contract</li>

                    <li>Quote</li>

                    <li>Quote Line Item (Create, Read, Edit)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Read or Edit on Asset Lifecycle dates, Pricing fields, and Context
                      Definition mapped fields</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Renew Asset / Contract and Forecasting</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>Initiate Renewal API</li>

                <li>Access Lifecycle-Managed Assets</li>

                <li>Calculate Prices API &amp; Calculate Taxes API</li>

                <li>Context Service Runtime</li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Asset</li>

                    <li>Asset Action</li>

                    <li>Asset State Period</li>

                    <li>Opportunity</li>

                    <li>Opportunity Line Item (Create, Read, Edit)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Full read and edit access on Opportunity Line Item fields written by the
                      Renewal Forecast flow to prevent empty renewal opportunities</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Cancel Asset / Contract</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>InitiateCancellation API</li>

                <li>Access Lifecycle-Managed Assets</li>

                <li>Calculate Prices API</li>

                <li>Context Service Runtime</li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Asset</li>

                    <li>Asset Action</li>

                    <li>Asset Action Source</li>

                    <li>Asset State Period (Create, Read, Edit)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Read and Edit on Asset Lifecycle end dates</li>

                    <li>Monthly Recurring Revenue and Amount fields</li>

                    <li>Asset Action fields</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e472 ">Usage Summarize and Usage-Based Products</td>

            <td data-label="Required Permission Sets and Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e475 ">
              <ul>
                <li>Revenue Cloud User PSL</li>

                <li>Calculate Prices API</li>

                <li>Context Service Runtime</li>

                <li>Usage Management / Rating permission sets</li>

              </ul>
            </td>

            <td data-label="Required Object Permissions and Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e478 ">
              <ul>
                <li>Objects<ul>
                    <li>Usage Summary</li>

                    <li>Usage Resource</li>

                    <li>Order Item Usage Resource Grant</li>

                    <li>Usage Resource Policy (Create, Read, Edit)</li>

                  </ul>
                </li>

                <li>Critical Field-Level Security<ul>
                    <li>Read and Edit on Grant, Policy, Summary Quantity, and status fields</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Common Revenue Cloud Permission Errors and Resolutions

Revenue Cloud application components and flows often hide buttons or return generic errors without naming the missing permission. Identify and resolve common permission issues based on the symptoms you encounter.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e921">Symptom or Error</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e924">Missing Permission or Field-Level Security</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112701e927">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">The <strong class="uicontrol">Create Order</strong> button doesn't appear on the page, or
              the order creation flow fails with a generic internal error.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">
              <ul>
                <li>Create Orders from Quotes permission or its partner equivalent</li>

                <li>PlaceOrder API access</li>

                <li>Read and create access on ApplicationUsageAssignment</li>

                <li>Field-level read and edit access on OriginalActionType on Order</li>

              </ul>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Assign the required user and API permissions, then update the user's profile or
              custom permission set to grant object access on ApplicationUsageAssignment and
              field-level security on Order.</td>

          </tr>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">Managed assets don't appear in the Managed Assets component on the account
              page.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">
              <ul>
                <li>Read access on Asset and AssetRelationship</li>

                <li>Field-level read access on RelatedAssetRole on AssetRelationship</li>

              </ul>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Update the user's profile or permission set to grant read access to both
              objects and field-level read access on RelatedAssetRole.</td>

          </tr>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">Clicking <strong class="uicontrol">Add Assets</strong> in the Sales Transaction Line Editor
              fails without displaying a clear permission error.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">Field-level read and edit access on required Asset fields used by the line
              editor</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Audit field-level security on the Asset object and grant read and edit access
              to all standard and custom fields referenced by the Sales Transaction Line Editor
              and context definition.</td>

          </tr>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">Users can't create or update Asset Lifecycle Management objects through the
              application or API, even after you assign the Access Lifecycle-Managed Assets
              permission set.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">Object permissions and field-level security on Asset, AssetAction,
              AssetActionSource, and AssetStatePeriod (not included in the Access
              Lifecycle-Managed Assets permission set)</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Create a custom permission set to explicitly grant create, read, and edit
              object permissions and field-level security on those four objects, and assign it to
              affected users.</td>

          </tr>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">Renewal forecast opportunities are created empty without opportunity line
              items.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">Field-level read and edit access on OpportunityLineItem fields populated by the
              Renewal Forecast flow</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Audit all OpportunityLineItem fields written by the renewal flow and grant read
              and edit access to the running user's profile or permission set.</td>

          </tr>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">Quote pricing, field mapping, or order submission fails intermittently, or the
              system silently drops mapped attributes across transactions.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">Context Service Runtime permission set license and permission set</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Assign the Context Service Runtime permission set license and permission set to
              all Transaction Management users.</td>

          </tr>
          <tr class="">
            <td data-label="Symptom or Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e921 ">Non-admin users encounter an undefined field error for related revenue
              transaction error logs when viewing quote line items.</td>

            <td data-label="Missing Permission or Field-Level Security" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e924 ">Field-level read access on RelatedRevenueTransactionErrorLogs or associated
              error log fields on Quote and QuoteLineItem</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d112701e927 ">Grant field-level read access on the error log fields on Quote and
              QuoteLineItem for non-admin user profiles or permission sets.</td>

          </tr>
        </tbody>
      </table>

## Operational Guardrails and Known Lifecycle Constraints

Review these Revenue Cloud transaction and asset lifecycle rules to prevent validation errors and blocked operations.

In addition to configuring object permissions and field-level security, account for these system behaviors when managing quotes, amendments, and renewals.

- Revenue Cloud validates that the quote, amendment, and renewal start dates align with current or future dates and asset lifecycle boundaries. Backdating an amendment or cancellation into the past, or renewing an asset before its lifecycle start date, triggers date validation errors.
- Initiating a second renewal when a future-dated asset state period or pending renewal already exists blocks the transaction and returns an error indicating that the asset is already renewed.
- Early renewal with ramp schedules is supported only when every child product in a bundle is term-defined rather than one-time or evergreen, and when Create a Ramp Schedule is enabled.