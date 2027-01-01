---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526eb07a6a985cfc002acee3d211ed48092722e9f8d5e572bfa0ab9c8e834128
title: Overview of Industry Order Management Callouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_overview_of_industry_order_management_callouts_236108.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_industry_order_management_callouts_236108.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f17bd3c911996032c591da589bc25daddd6283fb5395a5a1a0fcf51cf176d2
description: Callouts (also called callout tasks) are orchestration items that allow Order Management to automate integration with external systems during orchestration. There are some out of the box callouts that require less setup than creating your own.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Overview of Industry Order Management Callouts

Callouts (also called callout tasks) are orchestration items that allow Order Management to automate integration with external systems during orchestration. There are some out of the box callouts that require less setup than creating your own.

There are two types of integration to consider before building a callout. Order Management supports both types:

- Synchronous Integration: The callout expects the external system to complete a given request immediately, and provide a single response. As soon as the callout receives the response, the orchestration workflow continues, and the callout is moved to a **Completed** state. See: [Custom Synchronous Callouts](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_synchronous_callouts_236278.htm&release=264.0.0&type=5 "Configure a callout task capable of synchronously calling an integration procedure. Synchronous callouts are the easiest to use because they do not require coordination between different components.")
- Asynchronous Integration: The callout does not expect an immediate response. Rather, it expects one or more responses at some unknown point in the future. In the meantime, Order Management can't move past this particular task, though it can continue processing unrelated tasks. See: [Custom Asynchronous Callouts](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_asynchronous_callouts_236178.htm&release=264.0.0&type=5 "Configure a callout that waits for a response from a third-party application.")

The configuration within the System Interface object determines if the Callout will behave in synchronous or asynchronous mode. More specifically, the **Implementation** field configured within the System Interface associates the callout to an Apex class that handles the integration. There are a number of out of the box implementations you can use and extend.

It's important to understand the classes available. You can extend any included class to support different behavior from what is provided in the default implementations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Along with the two classes noted in the following table, there's a legacy class for synchronous integration: DefaultSystemInterface

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52937e67">
            <p style="margin-bottom:0;">Class</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52937e73">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d52937e67 ">
            <p>Synchronous
              integration:</p>
            <p style="margin-bottom:0;">XOMEnhancedSystemInterface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52937e73 ">
            <ul>
              <li>
                <p>In the JSON, includes the hierarchy of the order item or FRL. That
                  is, it notes the parents and children of the item.</p>
              </li>

              <li>
                <p>Can accept DataRaptors to change the default JSON payload.</p>
              </li>

              <li>
                <p>Sends POST requests.</p>
              </li>

              <li>
                <p>Understands conventional HTTP response codes:</p>
                <ul>
                  <li>
                    <p>Success codes: 200, 201, 202, 203, 204, 205, 206, 302,
                      304</p>
                  </li>

                  <li>
                    <p>Error codes: 408, 426, 500, 502, 503, 504, 440, 444, 520, 522,
                      523, 524, 525</p>
                  </li>

                </ul>

              </li>

              <li>
                <p>The URL (System SObject) and Path (System Interface SObject) are
                  used to construct the REST endpoint.</p>
              </li>

              <li>
                <p>The URL (System SObject) can also accommodate a named credential
                  (that is, callout:MyNamedCredential/path) but be sure to provide a Path
                  on the System Interface Object. The path cannot be left blank.</p>
              </li>

              <li>
                <p>Automatically completes the orchestration item or task when a
                  response is received.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d52937e67 ">
            <p>Asynchronous
              integration:</p>
            <p style="margin-bottom:0;">XOMAsyncSystemInterface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52937e73 ">
            <ul>
              <li>
                <p>Most of the comments for XOMEnhancedSystemInterface apply, except
                  the following:</p>
                <ul>
                  <li>
                    <p>Sends a callback URL as part of the request to the external
                      system, with the expectation that the external system calls back to
                      send a response or interim updates later.</p>
                  </li>

                  <li>
                    <p>The callback URL aligns with the XOMAsyncResponseRESTService
                      endpoint.</p>
                  </li>

                </ul>

              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Custom Asynchronous Callouts](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_asynchronous_callouts_236178.htm&release=264.0.0&type=5)**  
    Configure a callout that waits for a response from a third-party application.
- **[Configure a Custom Asynchronous Callout](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_custom_asynchronous_callout_236208.htm&release=264.0.0&type=5)**  
    You can configure a Callout Task capable of synchronously calling an Integration Procedure, but asynchronously awaiting one or more responses from a third party application.
- **[Custom Synchronous Callouts](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_synchronous_callouts_236278.htm&release=264.0.0&type=5)**  
    Configure a callout task capable of synchronously calling an integration procedure. Synchronous callouts are the easiest to use because they do not require coordination between different components.