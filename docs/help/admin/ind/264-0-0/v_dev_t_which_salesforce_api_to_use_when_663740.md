---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 557ef5c4509b87b20141886df9595d93c80ff88be0a4d650fc1b701712449911
title: Which Salesforce API to Use When
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_which_salesforce_api_to_use_when_663740.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_which_salesforce_api_to_use_when_663740.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d6a2df63991a642a311d0ad6f4d01a08aee2d3bb4b7da1751020d81d46d38e9
description: Salesforce APIs provide programmatic access to information. Vlocity Omnichannel Web APIs augment the many other APIs that the Salesforce platform provides. Many client applications will leverage some native Salesforce APIs in addition to Vlocity Web APIs to build a complete application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Which Salesforce API to Use When

Salesforce APIs provide programmatic access to information. Vlocity Omnichannel Web APIs augment the many other APIs that the Salesforce platform provides. Many client applications will leverage some native Salesforce APIs in addition to Vlocity Web APIs to build a complete application.

The following table is based on the Salesforce Help, [Which API Should I Use](https://help.salesforce.com/apex/htviewhelpdoc?id=integrate_what_is_api.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334411e44">
              <p style="margin-bottom:0;">API Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334411e50">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334411e56">
              <p style="margin-bottom:0;">When to Use It</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334411e62">
              <p style="margin-bottom:0;">Protocol</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334411e68">
              <p style="margin-bottom:0;">Data Format</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334411e75">
              <p style="margin-bottom:0;">Communication</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Salesforce REST API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Access to objects in your instance using a REST-style interface.
                Performs record-level CRUD operations, and queries and searches. Enables you
                to work with object metadata, approval processes, and process
                rules.</p>
              <p style="margin-bottom:0;">See the <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest_resources.htm" target="_blank">Force.com REST API Developer Guide.</a>
              </p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You want to leverage the REST architecture to integrate with your
                Salesforce instance programmatically. There is no WSDL requirement, which
                makes this API easier to use. This API is better suited than the SOAP APIs
                for browser-based applications, mobile apps, and highly-interactive social
                applications.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">REST</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">JSON, XML</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Synchronous</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">SOAP API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Integrates your organization’s data with other applications using
                SOAP. The SOAP API comes in two forms: the Enterprise WSDL, which is a
                strongly-typed representation, and the Partner WSDL, which is a weakly-typed
                representation, so the WSDL does not change across instances or as the
                underlying object model changes.</p>
              <p style="margin-bottom:0;">See the <cite>SOAP API
                  Developer Guide</cite>.</p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You have pre-existing middleware services that must work with WSDLs
                and XML data. If you do not specifically need SOAP access using WSDL
                definitions, use the REST APIs instead.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">SOAP, WDSL</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">XML</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Synchronous</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Chatter REST API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Displays Chatter-related data, especially in mobile apps. Works with
                Chatter feeds, users, groups, and followers; Salesforce Files and Files
                Connect; or recommendations, topics, notifications, Data.com, and other
                Salesforce features.</p>
              <p style="margin-bottom:0;">See the <cite>Chatter REST API
                  Developer Guide</cite>.</p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You want to integrate Chatter-related functionality into a mobile app,
                intranet site, or third-party web application.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">REST</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">JSON, XML</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Synchronous (photos are processed asynchronously)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Bulk API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Loads or deletes large numbers of records asynchronously by submitting
                batches that are Salesforce processes in the background. The Bulk API is
                based on REST principles. You can use it to query, insert, update, upsert,
                or delete a large number of records.</p>
              <p style="margin-bottom:0;">See the <cite>Bulk API
                  Developer Guide</cite>.</p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You have more than one million records to process and speed is
                required.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">REST</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">CSV, XML</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Asynchronous</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Metadata API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Manages customizations in your organization and builds tools that can
                manage the metadata model, not the data itself.</p>
              <p style="margin-bottom:0;">See the
                <cite>Metadata API Developer Guide</cite>.
              </p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You want to migrate changes, such as custom object definitions and
                page layouts, from a sandbox to your production environment.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">SOAP, WDSL</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">XML</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Asynchronous</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Streaming API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Provides a stream of data reflecting data changes in your
                organization.</p>
              <p style="margin-bottom:0;">For more information, see the <cite>Force.com
                  Streaming API Developer Guide</cite>.</p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You need near real-time notifications of when records are created or
                updated.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">Bayeux</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">JSON</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Asynchronous (stream or data)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Apex REST API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Enables you to build your own REST API in Apex. Exposes Apex classes
                as RESTful web services. Apex REST API supports both OAuth 2.0 and Session
                ID for authorization.</p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest.htm" target="_blank">Exposing Apex Classes as REST Web Services</a> in the
                <cite>Force.com Apex Code Developer Guide</cite>.
              </p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You need to build custom JSON responses or you want to expose custom
                functionality that you implemented in Apex.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">REST</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">JSON, XML, Custom</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Synchronous</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Apex SOAP API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p>Creates custom SOAP Web services in Apex. Exposes Apex classes as SOAP
                Web services. Apex SOAP API supports both OAuth 2.0 and Session ID for
                authorization.</p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_web_services.htm" target="_blank">Exposing Apex Methods as SOAP Web Services</a> in the
                <cite>Force.com Apex Code Developer Guide</cite>.
              </p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You need to build custom XML responses or you want to expose custom
                functionality that you implemented in Apex .</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">SOAP, WDSL</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">XML</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Synchronous</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e44 ">
              <p style="margin-bottom:0;">Tooling API</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e50 ">
              <p style="margin-bottom:0;">Enables you to build custom development tools for Force.com
                applications. Manages and deploys working copies of Apex classes and
                triggers and Visualforce pages and components. Set checkpoints, or heap dump
                markers, execute anonymous Apex, and access logging and code coverage
                information. See <a href="https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/" target="_blank">Force.com Tooling API</a>.</p>
            </td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e56 ">
              <p style="margin-bottom:0;">You want to add functionality to your existing development and
                integration tools. You want to build specialized development tools for a
                specific application or service.</p>
            </td>

            <td data-label="Protocol" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e62 ">
              <p style="margin-bottom:0;">REST, SOAP</p>
            </td>

            <td data-label="Data Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e68 ">
              <p style="margin-bottom:0;">JSON, XML, Custom</p>
            </td>

            <td data-label="Communication" class="slds-cell-wrap" style="vertical-align:top;" headers="d334411e75 ">
              <p style="margin-bottom:0;">Asynchronous</p>
            </td>

          </tr>
        </tbody>
      </table>