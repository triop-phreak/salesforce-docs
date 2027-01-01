---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b64957a7616e4dbe71e1c5ab8c5aa6a74be59b19e904be0a5bde38b4d3926038
title: Work Estimation CUD Operations Handler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_work_estimation_cud_operations_handler.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_work_estimation_cud_operations_handler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1d6d07eb3861491bc06479c414bc26e1a596bc8fa2716b3f7e18a37e25a5cb1
description: Use this LWC to listen to ‌LMS events related to create, update, and delete (CUD) operations. When these events are received, the LWC triggers the relevant APIs to manage records for quotes, work sources, line items, and work orders.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Work Estimation CUD Operations Handler

Use this LWC to listen to ‌LMS events related to create, update, and delete (CUD) operations. When these events are received, the LWC triggers the relevant APIs to manage records for quotes, work sources, line items, and work orders.

## Input Fields

These parameters manage the status of the LMS listeners for specific events, showing if they are enabled or disabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track produced or consumed events through LMS.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Create Quote Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the createquote event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Update Quote Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the updatequote event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Merge Work Order Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the mergeworkorder event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Work Order Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for createworkorder event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Cancel Work Order Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the cancelworkorder event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Remove Work Types Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the removeworktypes event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Creat Work Source Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the the createworksource event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Remove Work Source Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the removeworksource event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Work Type Operations Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the worktypeoperation event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Update Quote Status Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the updatequotestatus event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Apply Manual Discount Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the updatemanualdiscount event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable QLI Creation for Selected Work Orders Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the createworksourcesfromorders event is disabled.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger conditions during LMS events.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">quotecreated</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers on receiving the createquote event. This process creates
              the new quote and its work sources, and then passes back the new quote ID.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">navigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers after a Quote update. It initiates the updatequote LMS
              event, which follows the createworksourcesfromworkorders LMS event. This event
              processes the work source and QLI creation from selected work orders.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">workordergenerated</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers after the successful creation of parent and child work
              orders and Work Order Line Item (WOLIs), including the generated parent work order
              ID. Then, the mergeworkorder LMS event triggers when new work sources and QLIs merge
              into existing work orders, providing the parent work order ID.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">refreshworksourcelist</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers after the createworksource LMS event creates work sources.
              The removeworksource LMS event then indicates that work-source deletion has been
              processed.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">refreshworktypelist</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after listening to either of these LMS events:</p>
              <ul>
                <li>Worktypeoperation event</li>

                <li>Removeworktypes event</li>

                <li>Updatemanualdiscount event</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">loaderstatus</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after listening to ‌either of these LMS events when the
                loader status is false:</p>
              <ul>
                <li>Createquote LMS event</li>

                <li>Updatequote LMS event</li>

              </ul>
              <p>This event triggers after listening to the updatequotestatus LMS event under
                this criteria:</p>
              <ul>
                <li>Before updating the quote status field and when the loader status is
                  true.</li>

                <li>After updating the quote status field when the loader status is false.</li>

              </ul>
              <p>This event triggers after listening to the createworkorder LMS event under this criteria:</p>
              <ul>
                <li>Before creating the parent or child work orders or WOLIs when the loader
                  status is true.</li>

                <li>After creating the parent or child work orders or WOLIs when the loader status
                  is false.</li>

              </ul>
              <p>This event triggers after listening to the mergeworkorder LMS event under this criteria:</p>
              <ul>
                <li>Before merging the new work sources or QLIs of the existing work orders when
                  the loader status is true.</li>

                <li>After merging the new work sources or QLIs of the existing work orders when
                  the loader status is false.</li>

              </ul>
              <p>This event triggers after listening to the createworksource LMS event under
                this criteria:</p>
              <ul>
                <li>Before creating work sources when the loader status is true.</li>

                <li>After creating work sources when the loader status is false.</li>

              </ul>
              <p>This event triggers after listening to the removeworksource LMS event under
                this criteria:</p>
              <ul>
                <li>Before deleting the work sources when the loader status is true.</li>

                <li>After deleting the work sources when the loader status is false.</li>

              </ul>
              <p>This event triggers after listening to the worktypeoperation LMS event under
                this criteria:</p>
              <ul>
                <li>Before creating or updating or deleting the QLIs for a particular work type
                  when the loader status is true.</li>

                <li>After creating or updating or deleting the QLIs for a particular work type
                  when the loader status is false.</li>

              </ul>
              <p>This event triggers after listening to the removeworktype LMS event under this criteria:</p>
              <ul>
                <li>Before deleting the QLIs for selected work types when the loader status is
                  true.</li>

                <li>After deleting the QLIs for selected work types when the loader status is
                  false.</li>

              </ul>
              <p>This event triggers after listening to the updatemanualdiscount LMS event under
                this criteria:</p>
              <ul>
                <li>Before updating the QLIs with the new discount values when the loader status
                  is true.</li>

                <li>After updating the QLIs with the new discount values when the loader status is
                  false.</li>

              </ul>
              <p>This event triggers after listening to the cancelworkorder LMS event under this criteria:</p>
              <ul>
                <li>Before canceling the work order when the loader status is true</li>

                <li>After canceling the work order when the loader status is false.</li>

              </ul>
              <p>This event triggers after listening to the createworksourcesfromworkorders LMS
                event under this criteria:</p>
              <ul>
                <li>Before creating the work sources and the corresponding QLIs of a selected work
                  order list when the loader status is true.</li>

                <li>After creating the work sources and the corresponding QLIs of a selected work
                  order list when the loader status is false.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after listening to any of these LMS events, when there's an
                error during these events. The operation status for all the events is false:</p>
              <ul>
                <li>Createquote</li>

                <li> Updatequote </li>

                <li>Updatequotestatus</li>

                <li>Createworkorder</li>

                <li>Mergeworkorder</li>

              </ul>
              <p>This event triggers after listening to the createworksource LMS event under
                this criteria:</p>
              <ul>
                <li>After creating work source, when the operation status is true.</li>

                <li>After an error occurs while creating a work source when the operation status
                  is false.</li>

              </ul>
              <p>This event triggers after listening to the removeworksource LMS event under
                this criteria:</p>
              <ul>
                <li>After deleting a work source, when the operation status is true.</li>

                <li>After an error occurs while deleting a work source when the operation status
                  is false.</li>

              </ul>
              <p>This event triggers after listening to the worktypeoperation LMS event under
                this criteria:</p>
              <ul>
                <li>After creating or updating or deleting ‌the QLIs for a particular work type
                  when the operation status is true.</li>

                <li>After an error occurs while creating or updating or deleting ‌the QLIs for a
                  particular work type when the operation status is false.</li>

              </ul>
              <p>This event triggers after listening to the removeworktypes LMS event under this criteria:</p>
              <ul>
                <li>After deleting ‌the QLIs for a particular work type when the operation status
                  is true.</li>

                <li>After an error occurs while deleting ‌the QLIs for a particular work type when
                  the operation status is false.</li>

              </ul>
              <p>This event triggers after listening to the updatemanualdiscounts LMS event
                under this criteria:</p>
              <ul>
                <li>After updating the QLIs with the new discount values when the operation status
                  is true.</li>

                <li>After an error occurs while updating the QLIs with the new discount values
                  when the operation status is false.</li>

              </ul>
              <p>This event triggers after listening to the cancelworkorder LMS event under this criteria:</p>
              <ul>
                <li>After canceling the work orders when the operation status is true.</li>

                <li>After an error occurs while canceling the work orders when the operation
                  status is false.</li>

              </ul>
              <p>This event triggers after listening to the createworksourcesfromworkorders LMS
                event under this criteria:</p>
              <ul>
                <li>
                  <p>After creating the work sources and corresponding QLIs from the selected
                    existing work order list when the operation status is true.</p>
                </li>

                <li>After an error occurs while creating the work sources and corresponding QLIs
                  from the selected existing work order when the operation status is false.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

These are details of the LMS (Lightning Message Service) events that are monitored by the system to communicate various processes and their outcomes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Monitored</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event initiates a multi-step process to create work sources, which include
                the following key actions:</p>
              <ul>
                <li>Sets a lock to block concurrent runs and shows a loading spinner</li>

                <li>Creates work sources in batches</li>

                <li>Upon completion hides the spinner and displays a success or failure
                  notification, refreshes the list, and finally clears the lock and allows new
                  operations</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">removeworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event initiates a process to show a spinner and locks the operation to
              prevent conflicts. Then it deletes the Work Source and its line items. Afterwards,
              it provides feedback by hiding the spinner, showing a final status message, and
              refreshing the list.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createquote</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event initiates a safe creation process by first setting a lock to block
              concurrent requests while it creates the new Quote and, if needed, a related Work
              Source. After the process is complete, the system gives feedback by starting a
              quotecreated event with the new ID if it succeeds or an error message if it fails.
              After that, it hides the loading spinners and removes the lock.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">updatequote</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to update a quote. </p>
              <p>First, it sets a
                lock to prevent concurrent updates. If another update request is received while
                the process is running, that new request fails with an error.</p>
              <p>Next, the
                system updates the Quote record with the new fields provided in the
                payload.</p>
              <p>After the update is complete, the process provides a result:</p>
              <ul>
                <li>If successful, it triggers a navigation event with the action Next to move you
                  to the next screen</li>

                <li>If it fails, it shows an error message</li>

                <li>Finally, it hides any loading spinners and removes the lock, allowing new
                  operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">worktypeoperation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to manage work type operations such
                as create, update, or delete.</p>
              <p>
                First, the process performs two actions: </p>
              <ul>
                <li>It sets a lock to prevent concurrent operations. If another request is
                  received while this one is in progress, the new request fails and shows an
                  error</li>

                <li>It initiates a loaderstatus event to show a loading spinner</li>

              </ul>
              <p>Next, the system triggers batch requests to create, update, or delete the Quote
                Line Items as specified in the data. The system uses mulitple batches for records
                beyond 200.</p>
              <p>Once all batches are complete, a final set of actions is
                triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>The work type list on the screen is refreshed</li>

                <li>A success or failure notification</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">removeworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to manage the removal of Work
                Types.</p>
              <p>
                First, the process performs two actions:</p>
              <ul>
                <li>It sets a lock to prevent concurrent removal operations. If another remove
                  request is received while this one is in progress, the new request will fail and
                  show an error</li>

                <li>It initiates the loaderstatus event to show a loading spinner</li>

              </ul>
              <p>Next, the system triggers batch delete requests to remove the related Quote
                Line Items, using the IDs received in the payload. The system uses mulitple batches
                for records beyond 200.</p>
              <p>Once all batches are complete, a final set of actions is
                triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>The work type list on the screen is refreshed</li>

                <li>A success or failure notification </li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">updatemanualdiscount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to apply discounts to QLIs.</p>
              <p>

                First, the process performs two actions:</p>
              <ul>
                <li>It sets a lock to prevent concurrent discount updates while gives an error for
                  a new request.</li>

                <li>It initiates a loaderstatus event to show a loading spinner.</li>

              </ul>
              <p>Next, the system triggers batch update requests to apply the new discount
                fields to the QLIs as specified in the data payload.</p>
              <p> After all batches are
                complete, a final set of action is triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>The list of items on the screen is refreshed</li>

                <li>A success or failure notification is shows up</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">cancelworkorder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to cancel a work order.</p>
              <p>First
                the process performs two actions: </p>
              <ul>
                <li>It sets a lock to prevent concurrent cancellation attempts. If another request
                  is received while this one is in progress, the new request will fail and show an
                  error</li>

                <li>It initiates a loaderstatus event to show a loading spinner</li>

              </ul>
              <p>Next, the system updates the work order's status field to Canceled.</p>
              <p> Once
                the update is complete, a final set of actions is triggered: </p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>A success or failure notification</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createworksourcefromworkorders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to create work sources and line
                items from existing work orders.</p>
              <p>
                First, the process performs two actions:</p>
              <ul>
                <li>It sets a lock to prevent concurrent operations and error for a new
                  request</li>

                <li>It initiates a loaderstatus event</li>

              </ul>
              <p>Next, the system begins a two-part creation process in batches:</p>
              <ul>
                <li>First, it creates new Quote Line Work Sources, but only for those that don't
                  already exist on the quote</li>

                <li>Second, it creates the corresponding QLIs under each work source, using the
                  details from the original work order line items.</li>

              </ul>
              <p>Once all batches are complete, a final set of actions is triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>A success or failure notification</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">updatequotestatus</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to update the status of a
                quote.</p>
              <p> First, the process performs two actions:</p>
              <ul>
                <li>It sets a lock to prevent concurrent status updates. If another request is
                  received while this one is in progress, the new request will fail and show an
                  error.</li>

                <li>It initiates a loaderstatus event to show a loading spinner.</li>

              </ul>
              <p>Next, the system updates the Quote status field to Approved. After the update
                is complete, a final set of actions is triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>If the update fails, an error notification is shown to the user</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createworkorder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a multi-step process to create a complete work order
                hierarchy. First, the process performs two actions:</p>
              <ul>
                <li>It sets a lock to prevent concurrent creation processes. If another request is
                  received while this one is in progress, the new request will fail and show an
                  error.</li>

                <li>It initiates a loaderstatus event to show a loading spinner</li>

              </ul>
              <p>Next, the system begins a three-part creation process, using batch requests for
                large numbers of records:</p>
              <ul>
                <li>First, it creates the single parent work order</li>

                <li>Then, it creates the child work orders for each unique work source and work
                  type</li>

                <li>Finally, it creates the Work Order Line Items under the newly created child
                  work orders</li>

              </ul>
              <p>Once all records are created, a final set of actions is triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>If successful, it fires a workordergenerated event containing the new parent
                  Work Order ID</li>

                <li>If it fails, an error notification is shown to the user</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">mergeworkorder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers a complex, multi-step process to merge and create work
                orders and their line items. First, the process performs two actions:</p>
              <ul>
                <li>It sets a lock to prevent concurrent merge operations. If another request is
                  received while this one is in progress, the new request will fail and show an
                  error</li>

                <li>It fires a loaderstatus event to show a loading spinner</li>

              </ul>
              <p>Next, the system processes the work orders using the following logic, primarily
                in batches:</p>
              <ul>
                <li>Under certain conditions, it first createsparent work order</li>

                <li>For any new combinations of work source and work type, it creates new child
                  work orders and their corresponding WOLIs</li>

                <li>For combinations that already exist, it first deletes all old WOLIs from the
                  existing child work order and then creates the new WOLIs based on the updated
                  quote</li>

                <li>If required, it updates an existing work order to link it to the newly created
                  parent</li>

              </ul>
              <p>Once all operations are complete, a final set of actions is triggered:</p>
              <ul>
                <li>The loading spinner is hidden</li>

                <li>If successful, it fires a workordergenerated event containing the parent Work
                  Order ID</li>

                <li>If it fails, an error notification shows up</li>

                <li>Finally, the lock is removed, allowing new operations to begin</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>