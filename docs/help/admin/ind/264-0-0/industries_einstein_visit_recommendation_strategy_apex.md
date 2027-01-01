---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76c50bb7cb6e8426ca21bcc84333757a61b136cb66743f60f2eef5866605063c
title: Recommend Visits for Specific Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_recommendation_strategy_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_strategy_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b02fe9b453dcce0a572691f82e639060fd2d9f421cb3664b82629819e25f6a85
description: Use Apex to select a list of stores that you want Einstein to provide visit recommendations for. After you create an Apex action, use the Generate element in your strategy to select the Apex action.
products:
  - Consumer Goods
release: "264"
---
# Recommend Visits for Specific Stores

Use Apex to select a list of stores that you want Einstein to provide visit recommendations for. After you create an Apex action, use the Generate element in your strategy to select the Apex action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note We recommend that you use the Generate element to load the data. Using the Generate element helps overcome the per transaction limits imposed by the Salesforce governor.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important To use an Apex action in a strategy, ask your developer to annotate the appropriate method with @InvocableMethod.

Here's what an Apex class for filtering stores looks like:

```
global class LoadStores {
    global class RecommendationRequest {
        @InvocableVariable(label='Store Ids')
        public String siteIds;
    }
    
    @InvocableMethod(label='Get Stores from Request' description='Gets stores that are chosen in the request')
    public static List<List<Recommendation>> getVisits(List<RecommendationRequest> requests) {
        List<List<Recommendation>> recos = new List<List<Recommendation>>();
        for(RecommendationRequest request : requests){
            List<Recommendation> output = new List<Recommendation>();
            List<String> siteList = request.siteIds.split(',');
            List<RetailStore> stores = [SELECT Id, Name FROM RetailStore WHERE Id IN :siteList];
            for(RetailStore store : stores){
                Recommendation rec = new Recommendation(
                    Name = store.Name,
                    Description = store.Name,
                    ExternalId = store.Id
                );
                output.add(rec);
            }
            recos.add(output);
        }
        return recos;
    }
}
```

After you specify the Apex action in the strategy, specify the invocable variable label as the parameter for the Apex action. In the Map element of your strategy, map the parameter with the Id of the stores you want visit recommendations for. The store IDs must be specified inside double quotes in a comma-separated list.

#### See Also

- [Strategy Builder Generate Element](https://help.salesforce.com/s/articleView?id=platform.nba_strategy_elements_generate.htm&type=5&language=en_US)