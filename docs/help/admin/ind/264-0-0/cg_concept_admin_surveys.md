---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe071bf4ec115b9d6e2bd303236a3039302936c2796ee9a40cb2f870c5c52dd
title: Visit Surveys in the Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8daf48c7aff66bfc9c209c0b72fd91d327a10af4d6941c436b952bce084e242
description: Surveys are product-specific questions that are answered during visits. The Surveys page of the Consumer Goods offline mobile app shows the surveys associated with visits.
products:
  - Consumer Goods
release: "264"
---
# Visit Surveys in the Consumer Goods Cloud Offline Mobile App

Surveys are product-specific questions that are answered during visits. The Surveys page of the Consumer Goods offline mobile app shows the surveys associated with visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Surveys included in an activity are shown if:

- The activity is active.
- The job definition templates of the activity are active.
- The job definition template of the activity isn’t marked as Excluded.
- The visit template that's used for creating the visit is added in the activity.
- The start date and time of the visit is within the activity validity period.
- The Approval State of the activity is Approved or Not Relevant.
- The customer for whom the visit is created is related to the activity.

The surveys are grouped by source activity. The groups are sorted in alphabetical order of the activity source. The surveys are shown inside an activity based on sort order of the job definition template in ascending order. If the sort order isn’t added for a job definition template, the related survey is shown in the beginning of the list. If two job definition templates have the same sort order, then the related surveys are shown in alphabetical order.

Surveys are shown for these products:

- Historical products, if the Consider History option is selected in the associated activity. The value set in the Historical Products option of the associated visit template decides if historical products are shown.
- Products that are added to an activity. If the Consider Listing option is selected in the associated activity, then the products that are part of the assortment list of the customer are included for surveys. The products are determined based on these criteria:
    
    - If the Consider Modules option isn’t selected for customers, then all products assigned to the related product assortments are included in the survey.
    - If the Consider Modules option is selected for customers, then only the products that belong to product assortments with modules are included in the survey.
    
    If multiple relevant product assortments exist for the selected customer, then the system lists products from all product assortments without duplicates. If the same product is considered in several product assortments, then:
    - Based on the period of the product assortment product assignment, the system determines the validity of all products, and shows the product that has the maximum validity.
    - If multiple products have the same validity period, then the system considers the valid from dates of all the products and selects the oldest product.
    - If multiple products have the same Valid From and Valid Thru dates, then the system randomly selects a product.

- **[Filter Visit Survey Products](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_surveys_filter_products.htm&release=264.0.0&type=5)**  
    To view specific products from the complete list of products for which surveys are conducted, filter the product list. The filters are optional and collapsible, and are available for all visits.
- **[Manually Add Products to a Survey](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_visit_survey_products.htm&release=264.0.0&type=5)**  
    You can manually add products for which surveys are to be conducted during a visit.