---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5a9984d96586d73cdcefd1787dfa724468cca52aff4085de6d4e269dfc1d49c
title: RESTCPQInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_restcpqinterface_657059.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_restcpqinterface_657059.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0394b601accff592ff4da28a8b2231f72922c529613b4e210c4cfb25f0d455d9
description: The RESTCPQInterface builds the command structure from the Representational State Transfer (REST) request, which is in JavaScript Object Notation (JSON) format.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RESTCPQInterface

The RESTCPQInterface builds the command structure from the Representational State Transfer (REST) request, which is in JavaScript Object Notation (JSON) format.

**Type**

Strongly typed

**Triggered When**

The RESTCPQInterface is called in CPQHandler when the system detects a REST call.

**Called In**

The RESTCPQInterface is called in CPQHandler. The fillCommandStruct method is called before any processing is done. Using this method, you can implement almost any command structure, as long as it follows the /`services/apexrest/v1/CPQService/*` pattern. The pattern allows for an unknown number of folders or resource designators to be appended to the end. The number is probably limited by [RFC 7230](https://tools.ietf.org/html/rfc7230).

The fillOutReturn method takes the default return information from the executed methods, and then transforms or augments it to match the desired structure.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d317059e97">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d317059e103">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d317059e97 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d317059e103 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&gt; fillCommandStruct(System.RestRequest req, List&gt; parsed)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d317059e97 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d317059e103 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&gt; fillOutReturn(List&gt; returnData)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultRESTCPQInterfaceImplementationDefaultRESTCPQInterfaceImplementation is nonoperative. It returns the input as output without modification.

**Other Implementations**

The RESTCPQChangerRESTCPQChanger implementation builds the command structure from the REST request, which is in JSON format. From the command structure, you can get the command that is used in RESTResource.

**Input Parameters**

req

Type: REST request

The REST request that the endpoint received from Salesforce. See the Salesforce **Apex Developer Guide**, [RestRequest Class](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_restrequest.htm).

parsed

Type: List<Map<String, String>>

List of Price Book Entries processed so far

returnData

Type: List<Map<String, String>>

List of Price Book Entries processed so far

fillOutReturn

Type: List<Map<String, Object>>

Returns the data passed in

fillCommandStruct

Type: RESTRequest object and List<Map<String, String>>

Returns the data passed in

**Output Parameters**

List<Map<String, Object>>

Command structure for handler

List<Map<String, String>>

Data to serialize and return

**Sample Implementation**

```
global with sharing class DefaultRESTCPQInterfaceImplementation implements GlobalInterfaces.RESTCPQInterface
{
   global List<Map<string, string>> fillCommandStruct(RestRequest req, List<Map<string, string>> parsed)
   {
      return parsed;
   }
   global List<Map<string, object>> fillOutReturn(List<Map<string, object>> returnData)
   {
      return returnData;
   }
}
```