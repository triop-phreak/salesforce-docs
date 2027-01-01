---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b84359deaad5d2edd989c2427b42d80dd542410c902db9c1ec253c61de82b80
title: Named Fetch Trees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_named_fetched_trees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_named_fetched_trees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1f0cd4eb19aa964068bf4da1bde4975b07bf4fc9880dea3ba1e1b3ed48fd49b
description: Named fetch trees (NFTs) fetch data from a root object and its related child objects in a single request to reduce API calls.
products:
  - Consumer Goods
release: "264"
---
# Named Fetch Trees

Named fetch trees (NFTs) fetch data from a root object and its related child objects in a single request to reduce API calls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Named fetch trees (NFTs) describe the hierarchical relation between objects and have a root object and one or more child and subchild objects.

NFTs determine the rows to be returned from the objects depending on the defined parameters. NFTs fetch data from several objects with one request based on the requested sync method or the business logic call.

NFTs sync missing and updated information on mobile devices and reduce the complexity of the Where clause of tracked objects. For example, if a field rep wants to visit a store whose details aren’t available, NFTs can fetch all store information in one request.

Here’s an example to explain the NFT concept.

NFT\_Customer\_Contract\_c is a parent node with these child nodes:

- NFT\_Customer\_Contract\_Contract\_c\_Contract\_Product\_c
- NFT\_ Customer\_Contract\_Contract\_c\_Contract\_Tactic\_c

The parent and child nodes are linked by a join condition, which appears as the Object Join field and Parent Join field. The value defined in the Object Join field helps the object to associate with the parent. The Where clause is used to define the conditions based on which the data is filtered and retrieved.

The details of the join conditions are:

- NFT\_Customer\_Contract\_c:
    - Relationship: Parent
    - Object Name: Contract\_\_c
    - Join Field: Account\_\_c
    - Parent Join Field: None
    - Description: The object name and join field values indicate that for a set of account IDs, a list of contracts with the IDs are returned. At the parent level, the join field acts as the lookup field.
- NFT\_Customer\_Contract\_c\_Contract\_Product\_\_c
    - Relationship: Child
    - Object Name: Contract\_Product\_\_c
    - Join Field: Contract\_\_c
    - Parent Join Field: ID
    - Description: When evaluated, the NFT returns the details of the products and tactics related to the contract IDs, and the contracts that are retrieved. The join fields and parent fields define the relation between the objects.
- NFT\_Customer\_Contract\_c\_Contract\_Tactic\_\_c
    - Relationship: Child
    - Object Name: Contract\_Tactic\_\_c
    - Join Field: Contract\_\_c
    - Parent Join Field: ID
    - Description: When evaluated, the NFT returns the details of the products and tactics related to the contract IDs, and the contracts that are retrieved. The join fields and parent fields define the relation between the objects.