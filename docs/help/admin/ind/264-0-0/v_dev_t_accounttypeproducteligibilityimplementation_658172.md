---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f2d1c6dbbb1c96e1ee36d2c9c2222c3e42f33ab3a5583c30f5691327babe3db
title: AccountTypeProductEligibilityImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_accounttypeproducteligibilityimplementation_658172.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_accounttypeproducteligibilityimplementation_658172.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56fe7983b9bdcccba3c34737aa88826892df30ec7c966a1be4436d626c7ce4dc
description: AccountTypeProductEligibilityImplementation looks up the Account service-level agreement (SLA) and record type associated with an opportunity, order, or quote and checks them against the Product Eligibility related list. Eligibility rules are defined as exceptions—they are exclusions instead of inclusions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AccountTypeProductEligibilityImplementation

AccountTypeProductEligibilityImplementation looks up the Account service-level agreement (SLA) and record type associated with an opportunity, order, or quote and checks them against the **Product Eligibility** related list. Eligibility rules are defined as exceptions—they are exclusions instead of inclusions.

For example, if an Account has an SLA of Gold, the list of products returned includes only those products available to Gold customers. The list excludes any products not available to Gold customers.

**Interface**

ProductEligibilityInterfaceProductEligibilityInterface

**Sample Code**

```
global with sharing class AccountTypeProductEligibility implements GlobalInterfaces.ProductEligibilityInterface {
   global List<PricebookEntry> getEligibleProducts(SObject item, List<PriceBookEntry> retval) {
      List<PricebookEntry> afterFilter = new List<PricebookEntry> ();
      String nsprefix = ApplicationUtilities.getNameSpacePrefix();
      String pricebkId = (String) item.get('Pricebook2Id');
      ID recordId = (ID) item.get('ID');
      Logger.dbg('record Id is ' + recordId);
      Map<ID, String> productIdMap = new Map<ID, String> ();
      for (PriceBookEntry pbe: retval) {
         productIdMap.put(pbe.Product2Id, 'ProductId');
      }
      if (retval != null && retval.size() > 0 && pricebkId != null && pricebkId != '') {
         List<ProductEligibility_c> ruleList = [SELECT ID, AccountRecordType__c, AccountSLA__c, Product2Id__c, RuleBasis__c, StartDate__c, EndDate__c From ProductEligibility__c where Product2Id__c IN: productIdMap.keySet()];
         if (ruleList == null || (ruleList != null && ruleList.size() == 0)) {
            return retval;
         } else {
            Schema.SObjectType objType = item.getSObjectType();
            String objName = objType.getDescribe().getName();
            String query = 'SELECT ID, ' + ApplicationUtilities.getNamespacePrefix()
            'AccountRecordType_c,'
            ApplicationUtilities.getNamespacePrefix() + 'AccountSLA_c From';
            query += String.escapeSingleQuotes(objName);
            query += ' WHERE ID =:recordId LIMIT 1';
            //Logger.dbg('query is '+query);
            sObject[] dbList;
            try {
               dbList = Database.query(query);
            } catch (QueryException e) {
               Logger.dbg('Class AcctProductEligibilityImplementation : query error' + e);
            }
            if (dbList != null && dbList.size() == 1) {
               String accountRecordType = (String) item.get(ApplicationUtilities.getNamespacePrefix() + 'AccountRecordType__c');
               String accountSLA = (String) item.get(ApplicationUtilities.getNamespacePrefix() + 'AccountSLA__c');
               Logger.dbg('account record type is' + accountRecordType);
               Logger.dbg('account SLA is' + accountSLA);
               for (ProductEligibility__c pet: ruleList) {
                  Logger.dbg('start date is' + pet.StartDate__c);
                  Logger.dbg('end date is' + pet.EndDate__c);
                  if (pet.StartDate_c <= system.today() && (pet.EndDatec > system.today() || pet.EndDate_c == null)) {
                  String accountType = pet.AccountRecordType__c;
                  String sla = pet.AccountSLA__c;
                  //if account type is not specified, compare sla
                  if (accountType == null || (accountType != null && accountType == '')) {
                     if (sla != null && sla != '' && sla == accountSLA) {
                        productIdMap.remove(pet.Product2Id__c);
                        Logger.dbg('removing product Id ' + pet.Product2Id__c);
                     }
                  } else {
                  //if sla is not specified, compare account type
                  if (sla == null || (sla != null && sla == '')) {
                     if (accountType == accountRecordType) {
                        productIdMap.remove(pet.Product2Id__c);
                        Logger.dbg('removing product Id ' + pet.Product2Id__c);
                     }
                     }
                     //if both specified, compare both
                     else {
                        if (sla == accountSLA && accountRecordType == accountType) {
                           productIdMap.remove(pet.Product2Id__c);
                           Logger.dbg('removing product Id ' + pet.Product2Id__c);
                        }
                     }
                  }
               }
            }
            if (productIdMap != null) {
                  Logger.dbg(' prodcut Id list is ' + productIdMap.keySet().size());
                  afterFilter = [SELECT Id, Pricebook2Id, Product2Id, Product2.Type_c, Product2.SubType__c, ProductCode, Product2.Description, Product2.Name, UnitPrice, Name, Product2.JSONAttribute__c, RecurringPrice__c, IsActive
                     FROM PricebookEntry
                     where Pricebook2Id = : pricebkId AND IsActive = true AND Product2Id IN: productIdMap.keySet() Order by Product2.Name
                  ];
                  retval = afterFilter;
               }
            }
         }
      }
      return retval;
   }
}
```

**Related Implementations**

- DefaultEligibilityOpenImplementationDefaultEligibilityOpenImplementation
- DefaultProductEligibilityImplementationDefaultProductEligibilityImplementation
- EligibilityRulesFlowImplementationEligibilityRulesFlowImplementation
- FilterEligibilityImplementationFilterEligibilityImplementation