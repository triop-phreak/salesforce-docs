---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dc8be0b09db64a76238370e38e878743c4d0a3f286aa5ea217959035d12c0b8
title: Data Prep Terminology for Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_prep_terminology.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prep_terminology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47d79720003bb53f16286443e829e5046e1f5acde3b703d252b6c607c1783616
description: Einstein Discovery applies machine learning, statistical analysis, and AI to your data. These disciplines (and Einstein Discovery) use terminology that differs from what we use to describe CRM Analytics datasets and Salesforce objects.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Prep Terminology for Einstein Discovery

Einstein Discovery applies machine learning, statistical analysis, and AI to your data. These disciplines (and Einstein Discovery) use terminology that differs from what we use to describe CRM Analytics datasets and Salesforce objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Variables

In Einstein Discovery, a variable is a category of data. Variables correspond to columns in CRM Analytics datasets and fields in Salesforce objects. Data scientists sometimes refer to variables as attributes or features. The variable you want to analyze or predict is called the outcome variable. The other variables in the dataset are called explanatory variables (in descriptive analytics) or predictor variables (in predictive and prescriptive analytics).

## Observations

In Einstein Discovery, an observation represents an instance of the data you want to analyze. Observations correspond to rows in CRM Analytics datasets and records in Salesforce objects. When building a model, Einstein Discovery considers only those observations with a known outcome (the outcome variable for that observation contains a value).

## Data Types

Data types are described differently for Einstein Discovery, CRM Analytics datasets, and Salesforce objects:

- In Einstein Discovery, a _numerical variable_ represents number values you can perform math on. Numerical variables correspond to _measures_ in CRM Analytics datasets and _number fields_ in Salesforce objects.
- In Einstein Discovery, a _categorical variable_ represents text values. Categorical variables correspond to _dimensions_ in CRM Analytics datasets and _text fields_ in Salesforce objects. Categorical values are represented as structured text. In contrast, unstructured text values represent free-form text content, such as customer email and text communications, written survey responses, product reviews, social media posts, and so on.
- In Einstein Discovery, a _date variable_ represents date/time values. Categorical variables correspond to _dates_ in CRM Analytics datasets and _date fields_ in Salesforce objects.

#### See Also

- [Prepare Data for Analysis](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prep.htm&release=264.0.0&type=5 "Effective data preparation is key to getting great results with your insights, predictions, and improvements. Engage the data integration power of CRM Analytics to load and transform data from one or more data sources into a dataset for Einstein Discovery to analyze. You can pull data from Salesforce and external sources. You can also use third-party tools and utilities to further expedite data cleansing and wrangling tasks.")