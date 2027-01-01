---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f77420f31ed5540f005fa3f2963c58fe4e53330a1f2b41853fc57a2245d93945
title: ConnectApi.PostAuthorizationResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_post_auth_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_post_auth_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38af0ca181e451ec8ba5f2b8507cf62d2d86ae49a02f0c1087631045bb0cce96
description: Gateway response following a post authorization request.
---
# ConnectApi.PostAuthorizationResponse

Gateway response following a post authorization request.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1142024e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1142024e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1142024e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1142024e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">error</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm" title="Base error response.">ConnectApi.​ErrorResponse</a></samp></td>

              <td class="entry" headers="d1142024e53" data-title="Description"><span class="ph" id="error"><a name="error"><!-- --></a>Information about errors that occurred in the payment gateway
                  while evaluating the post authorization request.</span></td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">gatewayResponse</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="#" title="Gateway response following a post authorization request.">ConnectApi.​PostAuth​GatewayResponse</a></samp></td>

              <td class="entry" headers="d1142024e53" data-title="Description"><span class="ph" id="gatewayResponse"><a name="gatewayResponse"><!-- --></a>Payment gateway's response to the post authorization
                  request.</span></td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">paymentAuthorization</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_authorization_output.htm" title="Payment authorization output representation.">ConnectApi.​Payment​AuthorizationResponse</a></samp></td>

              <td class="entry" headers="d1142024e53" data-title="Description"><span class="ph" id="paymentAuthorization"><a name="paymentAuthorization"><!-- --></a>Payment gateway's response to the original
                  payment authorization request.</span></td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">paymentGateway​Logs</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm" title="Gateway log output.">ConnectApi.​GatewayLog​Response</a></samp>&gt;
              </td>

              <td class="entry" headers="d1142024e53" data-title="Description"><span class="ph" id="paymentGatewayLogs"><a name="paymentGatewayLogs"><!-- --></a>Stores information exchanged between the Salesforce
                  payments platform and external payment gateways. Gateway logs can also record
                  payloads from external payment entities.</span></td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">paymentGroup</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_group.htm" title="Payment group.">ConnectApi.​PaymentGroup​Response</a></samp></td>

              <td class="entry" headers="d1142024e53" data-title="Description"><span class="ph" id="paymentGroup"><a name="paymentGroup"><!-- --></a>Payment group, consisting of one or more payments, sent
                  to the gateway for the post authorization request.</span></td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">paymentMethod</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_method_output.htm" title="Payment method information response.">ConnectApi.​PaymentMethod​Response</a></samp></td>

              <td class="entry" headers="d1142024e53" data-title="Description"><span class="ph" id="paymentMethod"><a name="paymentMethod"><!-- --></a>Payment method used in the post authorization
                  request.</span></td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1142024e47" data-title="Property Name"><samp class="codeph apex_code">savedPayment​MethodStatus</samp></td>

              <td class="entry" headers="d1142024e50" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#SPMStatusEnum">ConnectApi.​PostAuthSPMStatus</a></samp></td>

              <td class="entry" headers="d1142024e53" data-title="Description">Saved payment method status. Valid values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">AlreadyExists</samp></li>

                  <li class="li"><samp class="codeph nolang">Created</samp></li>

                  <li class="li"><samp class="codeph nolang">Updated</samp></li>

                </ul>
              </td>

              <td class="entry" headers="d1142024e56" data-title="Available Version">61.0</td>

            </tr>

          </tbody>

        </table>