---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb992d6dfa7d7b5e0fd07f5a23cd6e19dbdfc905557507f32035873a8a49e381
title: Creating a PaymentGatewayStatus Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-create-payment-gateway-status-interface.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-create-payment-gateway-status-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efd4fd0dff397cab70baa43984b4062365d4124c7aaecc87391e689ecfcf984
products:
  - Salesforce Billing
---

# Creating a PaymentGatewayStatus Interface

Salesforce Billing implements the PaymentGatewayStatus interface to populate the `TransactionResult`’s `GatewayStatus` enum with the value of the return code that the external gateway set in `transactionResult`.


```apex
global interface PaymentGateWayStatus
{
    void populateGatewayStatus(TransactionResult transactionResult);
}
```

So, if you want your gateway package to process a `chargeTransaction` sent from Salesforce Billing, the package must implement `chargeTransaction` within a `PaymentGatewayAPI` class. Let’s see how this configuration looks in a sample CyberSource implementation.


```apex
global class CyberSourceAPI implements blng.PaymentGateWay, blng.PaymentGateWays, blng.PaymentGateWayStatus
{
    /**
    Implement other methods as described above
    */
    private static CyberSource service()
    {
        if (NULL == CyberSourceInstance)
        {
            CyberSourceInstance = CyberSource.getInstance();
        }
        return CyberSourceInstance;
    }
    /**
    * @name populateGatewayStatus
    * @description Method that populates the GatewayStatus enum on the TransactionResult,
    * given return codes that are already set in the TransactionResults
    * @param transactionResult
    */
    global static void populateGatewayStatus(blng.TransactionResult transactionResult)
    {
        service().populateGatewayStatus(transactionResult);
    }
}
```

