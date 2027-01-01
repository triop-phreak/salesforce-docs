---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: dbeb1152ee688c6382d963ab58f557a236ac29cc72b937c2889b8d6f1e2e4af9
title: ConnectApi.CartMessage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_message.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_message.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 820ee0a89ec1d67fcc1f991997d4021ea1f91a58b6ddf468a435490d8a5daa90
description: Cart message.
---
# ConnectApi.CartMessage

Cart message.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d845140e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d845140e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d845140e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d845140e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d845140e27" data-title="Property Name"><samp class="codeph apex_code">message</samp></td>
              <td class="entry" headers="d845140e29" data-title="Type">String</td>
              <td class="entry" headers="d845140e31" data-title="Description"><span class="ph" id="message"><a name="message"><!-- --></a>Cart message.</span></td>
              <td class="entry" headers="d845140e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d845140e27" data-title="Property Name"><samp class="codeph apex_code">messageId</samp></td>
              <td class="entry" headers="d845140e29" data-title="Type">String</td>
              <td class="entry" headers="d845140e31" data-title="Description"><span class="ph" id="messageId"><a name="messageId"><!-- --></a>ID of the object supplying the message.</span></td>
              <td class="entry" headers="d845140e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d845140e27" data-title="Property Name"><samp class="codeph apex_code">relatedEntityId</samp></td>
              <td class="entry" headers="d845140e29" data-title="Type">String</td>
              <td class="entry" headers="d845140e31" data-title="Description"><span class="ph" id="relatedEntityId"><a name="relatedEntityId"><!-- --></a>ID of the entity, for example, cart, cart item, or cart tax,
                  associated with the message.</span></td>
              <td class="entry" headers="d845140e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d845140e27" data-title="Property Name"><samp class="codeph apex_code">severity</samp></td>
              <td class="entry" headers="d845140e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#cartMessageSeverityEnum"><samp class="codeph apex_code">ConnectApi.​CartMessageSeverity</samp></a></td>
              <td class="entry" headers="d845140e31" data-title="Description">Severity of cart message. Values
                are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Error</samp></li>
                  <li class="li"><samp class="codeph apex_code">Info</samp></li>
                  <li class="li"><samp class="codeph apex_code">Warning</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d845140e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d845140e27" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d845140e29" data-title="Type">String</td>
              <td class="entry" headers="d845140e31" data-title="Description"><span class="ph" id="type"><a name="type"><!-- --></a>Type of message. Standard values include <samp class="codeph apex_code">Inventory</samp>, <samp class="codeph apex_code">Taxes</samp>, <samp class="codeph apex_code">Pricing</samp>, <samp class="codeph apex_code">Shipping</samp>, <samp class="codeph apex_code">Entitlement</samp>, <samp class="codeph apex_code">SystemError</samp>, and <samp class="codeph apex_code">Other</samp>.</span></td>
              <td class="entry" headers="d845140e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d845140e27" data-title="Property Name"><samp class="codeph apex_code">visible</samp></td>
              <td class="entry" headers="d845140e29" data-title="Type">Boolean</td>
              <td class="entry" headers="d845140e31" data-title="Description"><span class="ph" id="visible"><a name="visible"><!-- --></a>Specifies whether the message is visible (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or dismissed (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>
              <td class="entry" headers="d845140e33" data-title="Available Version">49.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CartMessagesSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_messages_summary.htm "Cart messages summary.")