---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6dad020dfd4cdf8d74e49e126fabf375062665fee1750baf23d21afff0ca6ff
title: Assessment Indicator Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_retail_concept_user_assesstask.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_retail_concept_user_assesstask.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7396c053c31bf52603d58659274cb74536d02704df997c69102a74b047b2ca15
description: During a visit, you capture store data and measure store performance by using a set of parameters that are defined by using the Assessment Indicator Definitions. For example, the count of a product on a shelf, or a product facing on a shelf. You can associate an Assessment Indicator Definition (AID) with one or more assessment task types such as Product, Product Category, Promotion, Planogram, and Custom on the mobile app.
products:
  - Consumer Goods
release: "264"
---
# Assessment Indicator Definition

During a visit, you capture store data and measure store performance by using a set of parameters that are defined by using the Assessment Indicator Definitions. For example, the count of a product on a shelf, or a product facing on a shelf. You can associate an Assessment Indicator Definition (AID) with one or more assessment task types such as Product, Product Category, Promotion, Planogram, and Custom on the mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

You can create the assessment indicator definitions with data types such as Number, Boolean, Date Time, Text, Decimal, or Picklist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note CG Cloud doesn’t support AIDs with Percentage and Multi-Select PickList as a data type. Consumer Goods Cloud Offline mobile app doesn't support AIDs with Picklist as a data type. You can face unexpected errors or results if you try to use or sync data having picklist AIDs on the Consumer Goods Cloud Offline mobile app.

You can use the AIDs in an Assessment Task for a Product, Product Category, Promotion, Planogram, or Custom task on the mobile or desktop app.

- **[Create an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aid.htm&release=264.0.0&type=5)**  
    To measure store performance and define targets in Retail Store KPIs (RSKPIs), define the Assessment Indicator Definitions and associate them with an assessment task.