---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9c092d5d95a31b4afae71fd4ee8a94612605a4e6ce60813d769d1d5ba644112
title: LocaleProductAvailability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_localeproductavailability_661689.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_localeproductavailability_661689.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0b302fb4e8b25c809c39026634a22088f57576a41bbfdd82ec7f0094a93d78
description: Filters line items based on the account postal code and state. When a list of products is passed in, the LocaleProductAvailability implementation checks the postal code and state entries against the Products Not Available related list. Availability rules are defined as exceptions—they are exclusions instead of inclusions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# LocaleProductAvailability

Filters line items based on the account postal code and state. When a list of products is passed in, the LocaleProductAvailability implementation checks the postal code and state entries against the Products Not Available related list. Availability rules are defined as exceptions—they are exclusions instead of inclusions.

**Interface**

ProductAvailabilityInterfaceProductAvailabilityInterface

**Sample Code**

```
global class LocaleProductAvailability implements GLobalInterfaces.ProductAvailabilityInterface {
   global List < PricebookEntry > getAvailableProducts(SObject item, List < PricebookEntry > pricebookEntrys) {
      String nsprefix = ApplicationUtilities.getNameSpacePrefix();
      String availBasis = 'PostalAndState';
      String ordPricebkId = (String) item.get('Pricebook2Id');
      String ordZip = (String) item.get('ShippingPostalCode__c');
      String ordState = (String) item.get('ShippingState__c');
      String stateQry = '';
      String postalQry = '(';
      String orderBy = ') order by Product2.Name';
      postalQry += nsprefix + 'FromPostalCode__c <= \'';
      postalQry += ordZip;
      postalQry += '\' and ';
      postalQry += nsprefix + 'ToPostalCode__c >= \'';
      postalQry += ordZip;
      postalQry += '\' ) ';
      stateQry += nsprefix + 'State__c = \'';
      stateQry += ordState;
      stateQry += '\'';
      String query = 'SELECT Id,Pricebook2Id,Product2Id,ProductCode,Product2.Description, ';
      query += 'UnitPrice,Name,';
      query += nsprefix + 'RecurringPrice__c,IsActive,Product2.Name,';
      query += 'Product2.' + nsprefix + 'JSONAttribute__c, ';
      query += 'Product2.' + nsprefix + 'Type__c ,';
      query += 'Product2.' + nsprefix + 'SubType__c ';
      query += 'FROM PricebookEntry where Pricebook2Id = \'';
      query += ordPricebkId;
      query += '\' AND IsActive=true ';
      query += 'AND Product2Id NOT IN (SELECT ';
      query += nsprefix + 'Product2Id__c from ';
      query += nsprefix + 'ProductAvailability__c';
      query += ' WHERE ';
      if (availBasis == 'Postal')
         query += postalQry;
      else if (availBasis == 'State')
         query += stateQry;
      else
         query += postalQry + ' or ' + stateQry;
      query += orderBy;
      List < PricebookEntry > retval = Database.query(query);
      System.debug('::::Query: ' + query);
      return retval;
   }
}
```

**Related Implementations**

- AvailabilityFlowOpenImplementationAvailabilityFlowOpenImplementation
- AvailabilityRulesFlowImplementationAvailabilityRulesFlowImplementation
- DefaultAvailabilityOpenImplementationDefaultAvailabilityOpenImplementation
- DefaultProductAvailabilityImplementationDefaultProductAvailabilityImplementation
- FilterAvailabilityImplementationFilterAvailabilityImplementation