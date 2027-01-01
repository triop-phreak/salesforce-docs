---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b6e4ac2136a3a459192db624c08af35ea4bae487a80f1859015bcac7148c972
title: Predictive Models in Companion Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_data_cloud_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_data_cloud_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44d915ae28a0cc74cb8720dee3cd821f4be02a76af01b174bdc56d09833bcee0
description: Access predictive models trained and activated in a home org from your Data Cloud One companion org. Data Cloud One supports multiorg access, which is ideal when a business is spread across different teams, countries, or brands. Model governance in the home-organization also simplifies model management and enables you to scale predictive AI across your entire ecosystem.
products:
  - Data 360
release: "264"
---
# Predictive Models in Companion Orgs

Access predictive models trained and activated in a home org from your Data Cloud One companion org. Data Cloud One supports multiorg access, which is ideal when a business is spread across different teams, countries, or brands. Model governance in the home-organization also simplifies model management and enables you to scale predictive AI across your entire ecosystem.

![An overview of how predictive models from AI Models are supported in home orgs and companion orgs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_data_cloud_one.png)

While models from AI Models in companion orgs are read-only, you can still leverage their predictive capabilities. Here are some ways to get predictions from a model activated in a home org.

- Predictions in a Data Model Object:
    
    Home org users can use a batch data transform or predict job to persist predictions to a data model object (DMO). Companion org users can use predictions in the DMOs as criteria or filters in segments to group data or in flows to automate based on prediction scores.
- On-Demand Predictions:
    
    Companion org users can use Flow, Apex, or agents to invoke a model to get predictions on-demand.