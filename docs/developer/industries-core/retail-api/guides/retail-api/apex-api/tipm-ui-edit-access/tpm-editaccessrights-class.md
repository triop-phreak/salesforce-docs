---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca26acf80fe2ccc039502a47264e90c0f8053d1a60c0b3f7bbf515ead57463f1
title: EARightsAccess Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tipm-ui-edit-access/tpm-editaccessrights-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-editaccessrights-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ec9f34db4500bd68738f7b78b8686350a9ea393ad72d91a416ba275c631b205
products:
  - Consumer Goods
---

# EARightsAccess Class

Use the `EARightsAccess` class to access EARights the application uses.

You can’t add new instances of this class. However, you can modify the existing instances to change EARights of the existing elements.

Each `EARightsAccess` instance provides these properties:

-   `Name`: String (name of the right)
-   `Type`: String (category of the right)
-   `Visible`: Boolean (indicates whether the referenced item is visible)
-   `Editable`: Boolean (indicates whether the referenced item is editable)

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.EARightsAccess eaRights;
```

## Supported Methods

## forRecordType

Set EARights for different record types of the Promotion and Tactic sObject by calling the `forRecordType` method on an `EARightsAccess` instance. This method returns a new `EARightsAccess` instance where you can set specific visibility and editability permissions for the record type ID of a record.

## Example

Here’s an example that shows how to disable the compensation model and SPC card for a specific tactic record type ID:


```nolang
global class TacticEARights implements System.Callable {

    global Object call(String action, Map<String, Object> args) {
        // Read Transaction Id
        String txId = (String) args.get('txId');
        // Get the Promotion Id
        Id promotionId = args.get('promotionId'); 
        // Get the EARights
        List<cgcloud.EARightsAccess> tacticRights = (List<cgcloud.EARightsAccess>) args.get('EARights');
        
        // Get the relevant record type id
        Id LUMP_SUM_TACTIC_RECTYPE_ID = '01x000000000000000';
        
        // Custom logic goes here
        for (cgcloud.EARightsAccess ear: tacticRights) {
            // EXAMPLE: Compensation Model is disabled for
            // specific Tactic RecordType id
            if (ear.Name == cgcloud__Tactic__c.cgcloud__Compensation_Model__c.getDescribe().getName()) {
                ear.forRecordType(recordTypeId).Editable = false;
            }
            
            // EXAMPLE: SPC card is disabled for
            // specific Tactic RecordType id
            if (ear.Name == 'SPEND_PLANNING_CARD') {
               ear.forRecordType(recrodTypeId).Editable = false;
            }
        }
        
    }
}
```

