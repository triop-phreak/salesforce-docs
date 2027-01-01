---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902e79e409d38c9ba4049d749aa1bcaf6f13bc0519affcb294af47e88bf11344
title: Relationships in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fe65ad8c749673ecf866cc80c66a4ce49a243f0024d9d2d4bccfe6ce91c342d
description: A relationship connects different tables based on common fields. Establish relationships between your data objects to enrich your data model without the need to define a join type. Using a relationship to combine objects makes data preparation and analysis easier and more intuitive. It’s recommended you use relationships to combine your data before trying out other options.
products:
  - Data 360
release: "264"
---
# Relationships in Tableau Semantics

A relationship connects different tables based on common fields. Establish relationships between your data objects to enrich your data model without the need to define a join type. Using a relationship to combine objects makes data preparation and analysis easier and more intuitive. It’s recommended you use relationships to combine your data before trying out other options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_important.png)

Important Relationships that already exist between your calculated fields within Data 360 are automatically imported into your semantic model. However, relationships that could cause conflicts aren’t imported, so you have to re-establish the relationship. The key qualifier is also imported directly from Data 360, but you need to add it manually to the imported relationships.

You can see all of your relationships in the Semantic Model Builder on the main Semantic Model page. A black line shows the relationship between two data objects.

![Relationships in Semantic Model Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Canvas_Relationship.png)

- **[Create a Relationship Between Data 360 Objects](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_relationship_create.htm&release=264.0.0&type=5)**  
    You can create a relationship between any two Data 360 objects in a semantic model.
- **[Edit or Delete a Relationship](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_relationship_edit.htm&release=264.0.0&type=5)**  
    You can edit or delete a relationship in your semantic model.
- **[Create a Relationship with Suggest Relationships](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_create_rel_with_einstein.htm&release=264.0.0&type=5)**  
    You can use Artificial Intelligence (AI) to get relationship suggestions and create relationships in Tableau Semantics. Suggestions are based on semantic objects and sample data added to your model.
- **[Cardinality in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_cardinality.htm&release=264.0.0&type=5)**  
    Define how objects in your Semantic Layer relate to each other to ensure accurate results and faster queries. By setting cardinality, you tell Tableau Semantics how records from one object connect to records in another, helping the system optimize joins, reduce duplicate data, and improve the reliability of your metrics.