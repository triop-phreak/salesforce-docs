---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3edb41243f016c6396f22f5439c073a52a536efeeb262b25f23f741f3a18592
title: ContractCache and SalesContractLineCache Nodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contractcache_and_salescontractlinecache_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contractcache_and_salescontractlinecache_nodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec0dfb119376e84ac8e1b076b40bd8f7bd6d515e74222b9187192f9da884abe4
description: Nodes are canonical objects containing the attributes mapped to real data by the consuming application. A structure is defined between the nodes to ensure that the right set of information is passed during each step of the process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# ContractCache and SalesContractLineCache Nodes

Nodes are canonical objects containing the attributes mapped to real data by the consuming application. A structure is defined between the nodes to ensure that the right set of information is passed during each step of the process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:15%">
          <col style="width:45%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38537e42">Nodes </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38537e45">Attributes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38537e48">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38537e51">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Nodes" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d38537e42 ">
              <p>ContractCache </p>
              <p style="margin-bottom:0;">(parent node)</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">Account</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d38537e51 ">
              <p>The input output type value is retrieved from the object. For example, Account and Description.</p>
              <p style="margin-bottom:0;">The account attribute is mandatory to create the node.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">Description</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d38537e51 ">
              <p>To create and update contracts, you must define the output type and specify the value of these mandatory output fields. These fields are case-sensitive.</p>
              <ul>
                <li>
                  <p>Status: The status of the contract.</p>
                </li>

                <li>
                  <p>IsAssociatedWithClm is flagged.</p>
                </li>

                <li>
                  <p>&lt;SourceobjectId&gt;</p>
                  <p>It isn't mandatory to add the word ‘source” as a prefix to the custom field. The custom field name must match the Contract, Contract Use Case Mapping, and Context Definition Mapping node structure.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 "> IsAssociatedWithClm</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">OUTPUT</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">SourceOpportunityId, SourceOrderId, SourceQuoteId, or any source custom field that the user has configured in the Contract object.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">OUTPUT</td>

          </tr>
          <tr class="">
            <td data-label="Nodes" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d38537e42 ">
              <p>SalesContractLineCache </p>
              <p style="margin-bottom:0;">(child node)</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">ParentReference</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">The ParentReference field gets automatically created when the context definition is created.</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">Product</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">UnitPrice</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">TotalPrice</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">ServiceDate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">ContractId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">ContractId is a mandatory field.</td>

          </tr>
          <tr class="">
            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e45 ">Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e48 ">INPUT OUTPUT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38537e51 ">Name is a mandatory field.</td>

          </tr>
        </tbody>
      </table>

## See Also

[Key Terms in Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_key_terms_context_service.htm&language=en_US)

[Create Custom Source Field for Contract Object](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_custom_source_field_for_contract_object.htm&language=en_US)