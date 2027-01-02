---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f59a35ca50709dc27759b01418510c7aa4b7f71717d2c157702dea655fee9f82
title: Configuring Salesforce Billing to Access Your PaymentGatewayAPI Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-configure-pgc-request.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-configure-pgc-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd1194f05fb7f737e2081c9b65f890684209e99d5248d39729fbe6fd6882f981
products:
  - Salesforce Billing
---

# Configuring Salesforce Billing to Access Your PaymentGatewayAPI Class

To integrate with a payment gateway package, Salesforce Billing must know which gateway package class contains the methods required to process a payment request and convert the results to data that Salesforce Billing can read. The Salesforce Billing custom setting Payment Gateway Config defines the class that Salesforce Billing calls from the gateway package. You must also add code that installs a record of the class in PaymentGatewayConfig.

First, create your primary gateway package class. For ease of reference, name it after your payment gateway, followed by “API.” The class must implement all three of our payment gateway interfaces. Here’s an example for CyberSource.


```apex
global class CyberSourceAPI implements blng.PaymentGateWay, blng.PaymentGateWays, blng.PaymentGateWayStatus
{}
```

Next, add code that lets you install a record of the class in PaymentGatewayConfig. For this example, we’ve titled our method `insertPaymentGatewayConfigCustomSettings`.


```apex
public void insertPaymentGatewayConfigCustomSettings()
{
    String gatewayName = 'CyberSource';
    List<blng__PaymentGatewayConfig__c> listofConfiguration = new List<blng__PaymentGatewayConfig__c>();
    blng__PaymentGatewayConfig__c gateway = new blng__PaymentGatewayConfig__c(
            Name = gatewayName,
            blng__ClassName__c = CyberSource.class.getName().substringBefore(gatewayName) + gatewayName + 'API');
    listofConfiguration.add(gateway);

    // get the all custom settings to check whether system has already settings or not
    Map<String, blng__PaymentGatewayConfig__c> mapOfConfigurationValues = blng__PaymentGatewayConfig__c.getAll();
    // if system does not have the gateway, then insert it
    if(!mapOfConfigurationValues.containskey(gatewayName)) {
        insert listofConfiguration;
    }
}
```

