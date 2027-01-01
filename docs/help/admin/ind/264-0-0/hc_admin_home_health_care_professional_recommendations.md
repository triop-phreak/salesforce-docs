---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c26cefe78c13c8649e3989e7e5b7ec3f64e020956d3903148b8fda27b84338
title: Care Professional Recommendations by Using Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_care_professional_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea61b5a5abfbf97656c2a1475775479956a7f75b0f0517b682bab8192438c0f2
description: Use Scoring Framework to get the top three recommended care professionals for patients based on care professionals’ missed appointment history, treatment frequency for multiple parameters, utilization rates, and average service appointment duration. Use this information to identify care professionals who are best suited for patient needs, and avoid last-minute rescheduling. Maximize patient satisfaction by assigning available care professionals with high effectiveness scores, and avoid discontentment among care professionals by distributing work equitably.
products:
  - Health
release: "264"
---
# Care Professional Recommendations by Using Scoring Framework

Use Scoring Framework to get the top three recommended care professionals for patients based on care professionals’ missed appointment history, treatment frequency for multiple parameters, utilization rates, and average service appointment duration. Use this information to identify care professionals who are best suited for patient needs, and avoid last-minute rescheduling. Maximize patient satisfaction by assigning available care professionals with high effectiveness scores, and avoid discontentment among care professionals by distributing work equitably.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Create a Custom Field and Object to Store the Target Variable and Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_scoring_framework_template_configuration_prerequisites.htm&release=264.0.0&type=5)**  
    Before you create a CRM Analytics template configuration in Scoring Framework, create a custom field on the Care Service Visit object to store the target variable and a custom object to store details of the recommended care professionals.
- **[Create a CRM Analytics Template Configuration to Get Care Professional Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_scoring_framework_template_configuration.htm&release=264.0.0&type=5)**  
    Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates recommendations about the top three recommended care professionals for patients.
- **[Input Features to Get Care Professional Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_input_features.htm&release=264.0.0&type=5)**  
    Select input features from a set of calculated values. In Health Cloud, a service resource is a care professional.
- **[CRM Analytics App Assets to Get Care Professional Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_app_assets.htm&release=264.0.0&type=5)**  
    The CRM Analytics app installed by the template configuration that you created to get recommended care professionals for visits contains preconfigured recipes that generate datasets, and a model.