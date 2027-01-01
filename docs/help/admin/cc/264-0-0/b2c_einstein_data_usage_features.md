---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44047b4f0d8930c44dc3075f7700fa0ada6af1e5984ca656522a9c310e0bc50e
title: Einstein Data Usage by Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_data_usage_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_data_usage_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab11222b4489da35c17725f0d10307a83e3aa37aeae78799a84e2e80818e9f7a
description: As an Einstein customer, it is important for you to know what data is being used in B2C Commerce and B2B Commerce products. These tables list the data that is used by each feature.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Einstein Data Usage by Feature

As an Einstein customer, it is important for you to know what data is being used in B2C Commerce and B2B Commerce products. These tables list the data that is used by each feature.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The tables list the customer data that's submitted by the Customer to Salesforce Services as defined in the Main Services Agreement (MSA). The tables also indicate which features use global models trained on Customer Data and the usage data that is used, which is data relating to users' interactions with Salesforce.

Data submitted to an Einstein feature may be used to train AI models, to improve your services and features, or to develop new features that you will have access to without additional cost. The models look for aggregated trends across multiple Salesforce Customers.

## Global Model Types

**B2C Commerce Catalog Global Model**: Machine learning model that works across catalogs of different customers. It pools together catalogs to better classify products or attributes of the products. The Catalog Global Model uses fields in the product catalogs (including name, description, primary category, category list, price, and custom attributes) and also uses linked assets such as images. The model is trained across customers that have not opted out of global modeling of catalogs. The Catalog Global Model will be used for customers that have opted out, but their data will not be used to train the model.

**Merchant Global Model**: Machine learning model that shares merchant activity/settings between customers, e.g., search dictionaries – Einstein suggests synonyms for generic product names based on cross-Merchant search activity.

## Customer Control

The Customer has control over whether their data contributes to global models in B2C Commerce. If an Einstein feature uses a global model, the Customer can opt out. Contact our Commerce Support team to manage how your data is used.

## Data Usage by Feature

B2C Commerce Features    
| Feature | Customer Data and Salesforce Objects Used | Uses Catalog Global Model | Uses Merchant Global Model |
| --- | --- | --- | --- |
| Einstein Product Recommendations | Shopper activity tracking and catalog data | Yes\* | No |
| Complete the Set | Shopper activity tracking and catalog data | Yes | No |
| Einstein Commerce Insights | Shopper activity tracking and catalog data | No | No |
| Einstein Search Suggestions | Shopper activity tracking and catalog data | No | No |
| Einstein Predictive Sort | Shopper activity tracking and catalog data | Yes | No |
| Einstein Dictionary Management | Shopper activity tracking and synonym dictionaries | No | Yes |

\*Not all recommendation strategies use the Catalog Global Model.

B2B Commerce Features    
| Feature | Customer Data and Salesforce Objects Used | Uses Catalog Global Model | Uses Merchant Global Model |
| --- | --- | --- | --- |
| Einstein Product Recommendations | Shopper activity tracking and catalog data | Yes\* | No |
| Einstein Semantic Search | Shopper activity tracking and catalog data | Yes | No |
| Catalog Recommendations | Catalog data | No | No |

\*Not all recommendation strategies use the Catalog Global Model.

#### See Also

- [B2C Commerce Einstein Data Sources](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_and_data.htm&release=264.0.0&type=5 "B2C Commerce Einstein uses catalog, order, and clickstream data to personalize the storefront.")
- [B2C Commerce Einstein Privacy and Consent](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_privacy_and_consent.htm&release=264.0.0&type=5 "Set the default tracking preference for your site, and review how opting out of tracking changes each B2C Commerce Einstein feature.")