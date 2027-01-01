---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c20e10edbd48ec543c2d04617566c73a5c478db92d36c90c4567561882cb5c2e
title: AssetFilterInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_assetfilterinterface_652570.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_assetfilterinterface_652570.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab439568524c01b0be9ae8104a321e0f80477882e95b13e7dfa630862cfe8bf2
description: The AssetFilterInterface provides a way to filter assets. Assets can be filtered based on billing assets, service assets, no contract assets, and more.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AssetFilterInterface

The AssetFilterInterface provides a way to filter assets. Assets can be filtered based on billing assets, service assets, no contract assets, and more.

You can use the getAssets REST API or the getAssets remote action to retrieve the assets.

**Type**

Strongly typed

**Triggered When**

The system triggers AssetFilterInterface when retrieving assets for an account or contract.

**Called In**

The AssetsListService class calls AssetFilterInterface to retrieve assets.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58131e70">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58131e75">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d58131e70 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d58131e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">String getFilterForAsset(String includesFilter, Id accountId)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultAssetFilterImplementationDefaultAssetFilterImplementation is the default implementation for the AssetFilterInterface. It provides four filters for assets.

**Other Implementations**

None

**Input Parameters**

getFilterForAsset takes two parameters. The first parameter is the filter string and the second parameter is the account ID associated with the assets.

**filterstring**

Required

Type: String

The filter to implement:

- `billedAssets` retrieves all billing assets
- `serviceAssets` retrieves all service assets
- `noContractAssets` retrieves all assets that are not linked to any contract
- `allAssets` retrieves all assets for the given account. This is the default filter.

**accountID**

Required

Type: Id

ID of the account associated with the assets

**Output Parameters**

The output is a filter SOQL string, which can be used as a part of the query to retrieve all assets.

**Sample Implementation**

```
global with sharing class DefaultAssetFilterImplementation implements GlobalInterfaces.AssetFilterInterface{
   global String getFilterForAsset(String includesFilter, Id accId) {
      String nsPrefix =  ApplicationUtilities.getNameSpacePrefix();
      String assetQuery = '';
      if(includesFilter == 'billedAssets'){
         assetQuery = 'AND BillingAccountId__c = \'' + accId + '\'';
      }else if(includesFilter == 'noContractAssets'){
         assetQuery = 'AND AccountId = \'' + accId + '\'';
         assetQuery += ' AND ' + nsPrefix+'ContractId__c = null ' ;
      } else if(includesFilter == 'noContractAssets'){
         assetQuery = 'AND AccountId = \'' + accId + '\'';
      } else if (includesFilter == 'serviceAssets'){
         assetQuery = 'AND ServiceAccountId__c = \'' + accId + '\'';
      } else if (includesFilter == 'allAssets'){
         assetQuery = 'AND AccountId = \'' + accId + '\'';
      } else {
         return assetQuery;
      }
      return assetQuery;
   }
}
```