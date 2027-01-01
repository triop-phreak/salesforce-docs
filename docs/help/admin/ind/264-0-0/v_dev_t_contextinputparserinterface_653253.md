---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e56730d26af6e8beb83b68ec8cdb717a37ae1894cd65362bd970580d1c9b4519
title: ContextInputParserInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_contextinputparserinterface_653253.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextinputparserinterface_653253.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 179d27dc6f5c1b96375e5bbc4056bb96737bbbf8ebce01ed8c624329867a65de
description: Acts as a bridge between a context parser (which usually generates a context map) and a context key generator. Depending on the object type, this interface invokes the AccountContextInterfaceAccountContextInterface, AssetsContextInterfaceAssetsContextInterface, ContractContextInterfaceContractContextInterface, GroupContextInterfaceGroupContextInterface, or UserContextInterfaceUserContextInterface to parse context information for the object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ContextInputParserInterface

Acts as a bridge between a context parser (which usually generates a context map) and a context key generator. Depending on the object type, this interface invokes the AccountContextInterfaceAccountContextInterface, AssetsContextInterfaceAssetsContextInterface, ContractContextInterfaceContractContextInterface, GroupContextInterfaceGroupContextInterface, or UserContextInterfaceUserContextInterface to parse context information for the object.

Using this interface, users can write hook extensions for context parsers. See Creating a Custom Context ParserCreating a Custom Context Parser.

**Type**

Loosely typed

**Triggered When**

Invoked by the ContextManager while creating a new Context.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237163e69">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237163e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d237163e69 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d237163e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('ContextInputParserInterface', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

ContextInputParserContextInputParser

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: parseContextInput

- input: Map<String, Object>
    
    - param: contextType, Type: String
- output: Map<String, Object> ContextValue
- options: Map<String, Object>