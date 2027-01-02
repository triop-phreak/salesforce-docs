---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bdd584906926fa0e826718c07c32421863c3d45c209d2acde64fa130f2d5280
title: RE_TacticTransfer Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/re-tactic-transfer-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/re-tactic-transfer-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 275faab75ad4598d8e3887e70dab96bd2652ba4b43f400da3ab94df2caabb3c5
products:
  - Consumer Goods
---

# RE_TacticTransfer Class

The `RE_TacticTransfer` Apex class provides programmatic access to the `RE_TacticTransfer` sObject and its related sObjects.

The `RE_TacticTransfer` class contains:

-   A List object of type cgcloud.RE_TacticTransfer with all the managed package tactic data.

    
    ```nolang
    List<cgcloud.RE_TacticTransfer> tacticProductTransferWrapper = (List<cgcloud.RE_TacticTransfer>) params.get('tacticTransfer');
    ```

-   A List object of type cgcloud.RE_TacticTransfer with all the tactic data.

    
    ```nolang
    List<cgcloud__Tactic__c> targetTacticList = (List<cgcloud__Tactic__c>) params.get('targetTacticList');
    ```

-   A List object of type Promotion__c with all the promotion data.

    
    ```nolang
    List<cgcloud__Promotion__c> targetPromotionList = (List<cgcloud__Promotion__c>) params.get('targetPromotionList');
    ```

-   A Boolean flag to determine if the record is a tactic product

    
    ```nolang
    Boolean isTacticProduct = (Boolean)params.get('isTacticProduct');
    ```


## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.RE_TacticTransfer tacticTransfer;
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`global RE_TacticTransfer.Record addTacticProduct(Tactic_Product__c tacticProduct)`|Adds a new tactic product to the tactic.|60.0|
|`global SObject getRecord()`|Returns the full sObject. <br/>To get the missing ID of the sObject, use the `getId()` method of the record wrapper.|60.0|
|`global RE_TacticTransfer.Record getTactic()`|Returns the main `tacticTransfer` record.|60.0|
|`global List<RE_TacticTransfer.TacticRecord> getTactics`|Returns a list of `RE_TacticTransfer.TacticRecord` instances with the tactic contents.|60.0|
|`global List<RE_TacticTransfer.Record> getTacticProducts()`|Returns a filtered list of `RE_PromotionTransfer.Record` instances with the tactic contents.|60.0|
|`global RE_TacticTransfer(Tactic__c tacticSObject)`|Constructor that loads all related data for the given `tacticTransfer` ID.|60.0|
|`global void setIsDeleted(Boolean value)`|Sets the `isDeleted` flag for the record.|60.0|

