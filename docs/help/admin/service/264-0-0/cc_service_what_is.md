---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5179121b6b5c730609459db372118f8836e8fea48cf32aa68e562b59d9254e
title: Autofill Case Fields with Einstein Case Classification Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_service_what_is.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_service_what_is.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f562a55e4100893e9c49f80d534a94499ce8e9ebf993b12e8fe80fb65c6c03
description: With Einstein Case Classification and Einstein Case Wrap-Up, remove the guesswork from completing case fields and resolve cases quickly and consistently.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Autofill Case Fields with Einstein Case Classification Apps

With Einstein Case Classification and Einstein Case Wrap-Up, remove the guesswork from completing case fields and resolve cases quickly and consistently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When you enable Einstein classification apps—Einstein Case Classification (1) and Einstein Case Wrap-Up (2)—your service reps can see Einstein’s predictions at both ends of the case lifecycle: when a case is created and when a chat with the customer ends. To set up one or both apps, create a model that tells Einstein what closed cases to learn from. Einstein can then predict field values for most checkbox, picklist, and lookup fields on a case. Your service reps see Einstein’s recommendations in the Service Console.

![Einstein Case Classification and Case Wrap-Up show recommendations in the Service Console.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/case_classification/cc_classification_apps.png)

To get started, explore the Try Einstein version of the classification apps, which lets you build one model for each app. The Einstein for Service add-on license provides the full version that lets you create five models per app. That way, you can customize models for different parts of your business. The add-on license also lets Einstein Case Classification automate field completion and optionally route cases.

- **[Einstein Classification Key Concepts](https://help.salesforce.com/s/articleView?id=service.cc_service_key_concepts.htm&release=264.0.0&type=5)**  
    Explore case classification key concepts including models, segments and examples cases, case automation, and case routing.
- **[Prepare for Einstein Classification Apps](https://help.salesforce.com/s/articleView?id=service.cc_service_considerations.htm&release=264.0.0&type=5)**  
    Before you set up Einstein classification apps, review the data requirements, address data problems early, and learn how to introduce these features to your support team.
- **[Set Up Einstein Classification Apps](https://help.salesforce.com/s/articleView?id=service.cc_service_setup.htm&release=264.0.0&type=5)**  
    Choose closed cases for Einstein to analyze, and decide where and how case fields are predicted. Then, build your classification models and give service reps access to predictions.
- **[Use Einstein Classification Apps in the Service Console](https://help.salesforce.com/s/articleView?id=service.cc_service_agent_experience.htm&release=264.0.0&type=5)**  
    Einstein Case Classification and Einstein Case Wrap-Up help you fill in fields on cases by recommending or selecting field values based on similar closed cases. Simply view, select, and save recommendations from the Lightning Service Console.
- **[Track Einstein Classification App Performance](https://help.salesforce.com/s/articleView?id=service.cc_service_performance.htm&release=264.0.0&type=5)**  
    The performance dashboard shows you how well Einstein’s predictions are working. View the performance of predictions compared to the field value at the time the case is closed. For Case Classification and Case Wrap-Up, you can use this information to help determine automation levels.
- **[Update Your Einstein Classification Model](https://help.salesforce.com/s/articleView?id=service.cc_service_pause.htm&release=264.0.0&type=5)**  
    Update an active Einstein classification model to add or remove fields, change which cases it applies to, or adjust field prediction settings.