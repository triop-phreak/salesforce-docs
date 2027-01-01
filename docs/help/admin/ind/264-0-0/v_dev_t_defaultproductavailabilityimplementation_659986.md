---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c095a337d2c0050c626f00bd6183809efca06973787c2be825842a9573bc2f09
title: DefaultProductAvailabilityImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultproductavailabilityimplementation_659986.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductavailabilityimplementation_659986.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6113265653c3bf370dd90bd0423ed8986fbf8ca6410b9da75abab9ea1cb8a26
description: The DefaultProductAvailabilityImplementation handles product availability by returning different outputs depending on the presence of PriceBookEntry (PBE) records in the input.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultProductAvailabilityImplementation

The DefaultProductAvailabilityImplementation handles product availability by returning different outputs depending on the presence of PriceBookEntry (PBE) records in the input.

- No PriceBookEntry records in input: It retrieves and returns all PBEs related to the Pricebook associated with the parent entity (e.g., Order, Quote, etc.).
- PriceBookEntry records in input: It returns the input as output without any modification.

Interface

ProductAvailabilityInterface

Sample Code

```
    global List<PriceBookEntry> getAvailableProducts(SObject item, List<PriceBookEntry> retval)
    {
        if(retval ==null || (retval !=null && retval.size()==0))
        {
            retval = new List<PriceBookEntry> ();
            try
            {
                List<String> queryFields = new List<String>{'Id'
                    ,'Pricebook2Id'
                    ,'Product2Id'
                    ,'ProductCode'
                    ,'Product2.Type__c'
                    ,'Product2.SubType__c'
                    ,'Product2.Description'
                    ,'UnitPrice'
                    ,'Name'
                    ,'Product2.Name'
                    ,'Product2.JSONAttribute__c'
                    ,'RecurringPrice__c'
                    ,'IsActive'};
                Id pricebookId = null;
                String parentCurrencyIsoCode = null;
                String queryCondition = ' WHERE Pricebook2Id = :pricebookId ';
                queryCondition += ' AND (Product2.recordTypeId = null OR Product2.recordType.DeveloperName = \'Product\')';
                try
                {
                    pricebookId = (Id) item.get('Pricebook2Id');
                }
                catch (Exception e)
                {
                    SObject parentItem =
                        PredictiveObjectStore.getInstance().fetch(item.Id, new Set<String>{'Pricebook2Id'});
                    pricebookId = (Id)parentItem.get('Pricebook2Id');
                }
                
                if(UserInfo.isMultiCurrencyOrganization())
                {
                    try
                    {
                        parentCurrencyIsoCode = (String) item.get('CurrencyIsoCode');
                    }
                    catch (Exception e)
                    {
                        SObject parentItem =
                        PredictiveObjectStore.getInstance().fetch(item.Id, new Set<String>{'CurrencyIsoCode'});
                        parentCurrencyIsoCode = (String)parentItem.get('CurrencyIsoCode');
                    }
                    queryFields.add('CurrencyIsoCode');
                    queryCondition += ' AND CurrencyIsoCode = :parentCurrencyIsoCode';
                }
                
                String query = 'SELECT '+String.join(queryFields,',')+' FROM PricebookEntry '+queryCondition;
                retval = Database.query(query);
            }
            catch(Exception e)
            {
                throw e;
            }
       }

       return retval;
    }
}  
```

Related Implementations

- AvailabilityFlowOpenImplementation
- AvailabilityRulesFlowImplementation
- DefaultAvailabilityOpenImplementation
- FilterAvailabilityImplementation
- LocaleProductAvailability