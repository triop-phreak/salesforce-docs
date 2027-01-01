---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95f2340137e03ada0709553ee9bd772010786b446c584e40090a0ebb2898e8ab
title: ABOAssetInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_aboassetinterface_652259.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_aboassetinterface_652259.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63387d8b0de3922769691061767079f98e17a6c31bdcdc1ec47b33b49908dfe3
description: Line item objects include the AssetReferenceId__c field. For new orders, the AssetReferenceId__c field is initialized to be the order ID. The field is copied from the asset when the order is created. The ABOAssetInterface implementation determines whether to create a new asset or update an existing asset based on the value of the AssetReferenceId__c field.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ABOAssetInterface

Line item objects include the AssetReferenceId\_\_c field. For new orders, the AssetReferenceId\_\_c field is initialized to be the order ID. The field is copied from the asset when the order is created. The ABOAssetInterface implementation determines whether to create a new asset or update an existing asset based on the value of the AssetReferenceId\_\_c field.

**Type**

Strongly typed

**Triggered When**

The ABOAssetInterface is triggered when an order is submitted.

**Called In**

The ABOAssetInterface is called in the ObjectsClonerController class.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178837e62">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178837e67">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d178837e62 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d178837e67 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">sObject createAsset(Map&lt;String, Object&gt; input); Map&lt;String, Object&gt; getAssetList(Map&lt;String, Object&gt; input);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultABOAssetImplementationDefaultABOAssetImplementation updates the asset using the same AssetReferenceId.

**Other Implementations**

The RetireABOAssetImplementationRetireABOAssetImplementation changes the provisioning status of the existing asset to `retired` and creates a new asset with the provisioning status `active`.

**Input Parameters**

createAsset

assetReferenceId

Type: String

The asset reference ID

assetList

Type: List <String>

The list of Asset objects

getAssetList

assetReferenceIdList

Type: List<String>

The list of asset reference IDs

**Output Parameters**

createAsset

Type: Map<String>Object

Returns the newly create or existing Asset object

getAssetList

Type: Map<String, Object>

Returns the list of Asset objects with the asset reference IDs

**Sample Implementation**

```
global with sharing class DefaultABOAssetImplementation implements GlobalInterfaces.ABOAssetInterface {
 global sObject createAsset(Map<String, Object> input) {
  String assetReferenceId = (String) input.get('assetReferenceId');
  List<Asset> assetList = (List<Asset>) input.get('assetList');
  if (!String.isBlank(assetReferenceId) && assetList != null && assetList.size() > 0) {
   for (Asset ast: assetList) {
    if (ast.AssetReferenceId__c.equals(assetReferenceId))
     return ast;
   }
  }
  return null;
 }
 global Map<String, Object> getAssetList(Map<String, Object> input) {
  Map<String, Object> outputMap = new Map<String, Object> ();
  List<Asset> assetList;
  List<Id> assetRefList = (List<Id>) input.get('assetReferenceIdList');
  if (assetRefList != null && assetRefList.size() > 0) {
   assetList = [Select Name, ProvisioningStatus__c, AssetReferenceId__c from Asset where AssetReferenceId__c IN: assetRefList];
   if (assetList != null && assetList.size() > 0) {
    outputMap.put('assetList', assetList);
   }
  }
  return outputMap;
 }
}
```

See Asset-Based Ordering and Asset Reference IDsAsset Reference IDs.