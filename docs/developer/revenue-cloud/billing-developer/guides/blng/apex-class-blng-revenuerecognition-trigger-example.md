---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 885291cac86d2f25d4cf660eaad8d79076fcf5fc9c91a842dc4e75d53bec3c18
title: Calling the Revenue Recognition Service with APEX Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-class-blng-revenuerecognition-trigger-example.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-revenuerecognition-trigger-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56790da6bd68f0745a324cfb46ca574b1d2db99ecbd97d6e9fd815892ab0b71d
products:
  - Salesforce Billing
---

# Calling the Revenue Recognition Service with APEX Triggers

You can call the Revenue Recognition service with a custom APEX trigger.

For a list of input and output parameters, see [Revenue Recognition Service Developer Guide](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-revenuerecognition-intro.md).


## Example

In this example, we want to create a revenue schedule for an invoice line after its status changes to Posted. The org uses legal entities, so we included the legal entity in an input.

**important:** Always review field validations and mapping to ensure you can trigger your process without any errors.


```nolang
//In this example, we want to create a revenue schedule for an invoice line after its status changes to Posted.
//The example uses the InvoiceLine object in the billing package, where the API name is blng__InvoiceLine__c.
//For your specific use case, replace blng__InvoiceLine__c with the desired API name object.

trigger GenerateRevenueOnInvoiceLineActivation on blng__InvoiceLine__c (before insert) {
   
    blng__InvoiceLine__c[] newInvoiceLine = Trigger.new;
    blng__InvoiceLine__c[] oldInvoiceLine = Trigger.old;
    
    blng.RevenueRecognitionInput[] inputs = new List<blng.RevenueRecognitionInput>();
    
    Integer i = 0;
    for (blng__InvoiceLine__c newInvoiceLine : newInvoiceLine) {
        if (newInvoiceLine.blng__InvoiceLineStatus__c != oldInvoiceLine[i].blng__InvoiceLineStatus__c && 
            newInvoiceLine.blng__InvoiceLineStatus__c == 'Posted') {
            blng.RevenueRecognitionInput input = new blng.RevenueRecognitionInput();
            input.source = newInvoiceLine.ID;
            input.sourceFieldName = 'InvoiceLine';
            input.revenueAmount = newInvoiceLine.blng__Balance__c;
            input.startDate = newInvoiceLine.blng__StartDate__c;
            input.endDate = (Date.today()).addMonths(2);
            input.revenueRecognitionRuleId = newInvoiceLine.blng__Product__r.blng__RevenueRecognitionRule__c;
            input.legalEntityId = newInvoiceLine.blng__LegalEntity__c;
            inputs.add(input);
        }
        i++;
    }
    
    if (inputs != null && inputs.size() > 0) {
        List<blng.RevenueRecognitionResponse> response = blng.RevenueRecognition.recognizeRevenue(inputs);
    }
 
}
```

