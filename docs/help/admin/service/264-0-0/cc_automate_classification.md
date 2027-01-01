---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffc50ea14db585cb16e5dbf216ba7e440a9b06869589f3d2eead874211ee947a
title: Automate Classification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_automate_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_automate_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8b5b69d3d5300bafbba4ffd5eaefa0816637363c0c1f23cd21804f4903ad415
description: Streamline service with automation. Set a confidence threshold to select and save Einstein’s field predictions on your case, and run assignment rules.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Automate Classification

Streamline service with automation. Set a confidence threshold to select and save Einstein’s field predictions on your case, and run assignment rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

With the Try Einstein version, you can’t automate field values: Einstein can select the best value for a field but can’t automatically update the case or have Einstein Case Routing assign it to the right service rep.

The paid version of Einstein Case Classification and Case Wrap-Up is available with the Service Cloud Einstein add-on license. This license allows for five models per app. For Einstein Case Classification, it also includes automatic field updates and Einstein Case Routing. To upgrade, talk to your Salesforce account executive.

- **[Einstein Classification Prediction Confidence](https://help.salesforce.com/s/articleView?id=service.cc_service_confidence_faq.htm&release=264.0.0&type=5)**  
    Review common questions about field prediction options and confidence thresholds.
- **[Configure Automated Field Predictions](https://help.salesforce.com/s/articleView?id=service.cc_service_populate.htm&release=264.0.0&type=5)**  
    After your Einstein classification model is built, it’s time to decide how much prediction automation you’re comfortable with. For Case Classification and Case Wrap-Up, Einstein recommends the top three field values for each field in your model, or you can have Einstein select the best value. For Einstein Case Classification, Einstein can also save the best value automatically.
- **[Run Assignment Rules for Einstein Case Classification](https://help.salesforce.com/s/articleView?id=service.cc_service_rules.htm&release=264.0.0&type=5)**  
    When Einstein Case Classification automatically saves predicted field values to a case, Einstein Case Routing can use your existing case routing logic to route the case to the right service rep. You need the Service Cloud Einstein add-on license to use Einstein Case Routing.