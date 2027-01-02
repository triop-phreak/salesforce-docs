---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 975df5af3f1e819bb92cb3f1b15c7e63c60b6f0467b20c9f35095ea4f745dca9
title: Configuring Salesforce Billing to Read Your Mapping Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-configure-billing-read-metadata.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-configure-billing-read-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b1eb0160fab491f6aef3ccb1d44275ff713a2320d69c09719f160a1caa15b43
products:
  - Salesforce Billing
---

# Configuring Salesforce Billing to Read Your Mapping Metadata

After you’ve set up your mapping metadata, configure your payment gateway adapter Apex class to read the gateway status and assign it to `TransactionResult`.

First, define a `GatewayStatusType` enum.


```apex
global Enum GatewayStatusType { Success, 
                                Decline, 
                                ValidationError, 
                                PermanentFail, 
                                RequiresReview, 
                                Indeterminate, 
                                SystemError }
                                
// Set gatewayStatus
global void setGatewayStatus(GatewayStatusType gatewayStatus)
{
    this.gatewayStatus = gatewayStatus;
}

// Get gatewayStatus
global GatewayStatusType getGatewayStatus()
{
    return gatewayStatus;
} 
```

Next, add code that reads your GatewayStatusMapping metadata and sets the correct gateway status in your TransactionResult object. Here’s one way you can configure it.


```apex
private static Map<string, blng.TransactionResult.GatewayStatusType> mapGatewayStatusEnumTypesByStrings =
                new Map<string, blng.TransactionResult.GatewayStatusType>();
static {
    List<blng.TransactionResult.GatewayStatusType> enumValues = blng.TransactionResult.GatewayStatusType.values();
    for (Integer i = 0; i < enumValues.size(); i++) {
        mapGatewayStatusEnumTypesByStrings.put(enumValues.get(i).name(), enumValues.get(i));
    }
}

// default Gateway Status - It should be always Indeterminate to avoid duplicate payments
private static final blng.TransactionResult.GatewayStatusType defaultGatewayStatus = blng.TransactionResult.GatewayStatusType.Indeterminate;
        
/**
* Does a SOQL lookup on the mapper table and gets the gateway status mapped to the return code
* Returns the default enum if no match is found
* @param transactionResult
*/
public void populateGatewayStatus(blng.TransactionResult transactionResult) {
    blng.TransactionResult.GatewayStatusType gatewayStatus = defaultGatewayStatus;
    String returnCode = transactionResult.getResponseCode();
    if (returnCode != null) {
        List<GatewayStatusMapping__mdt> gatewayStatusMaps = [
                SELECT GatewayStatus__c
                FROM GatewayStatusMapping__mdt
                WHERE ResponseCode__c = :returnCode
                LIMIT 1
        ];
        if (!gatewayStatusMaps.isEmpty()) {
            gatewayStatus = mapGatewayStatusEnumTypesByStrings.get(gatewayStatusMaps.get(0).GatewayStatus__c);
            if (gatewayStatus == null) {
                gatewayStatus = defaultGatewayStatus;
            }
        }
    }
    transactionResult.setGatewayStatus(gatewayStatus);
}
```

