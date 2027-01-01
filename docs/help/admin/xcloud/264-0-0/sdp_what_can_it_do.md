---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd8f8589da012f9e49082d71c714907fb8ccd28ba0e0332570eaa1937f7655ad
title: What Can I Do with Data Pipelines?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_what_can_it_do.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_what_can_it_do.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe700c8fb83d97c59dcd1daaa64db7591cc9690a5866ab56ba86fe7a2022cfe
description: Before Data Pipelines, companies often resorted to exporting data, enriching it in external systems, and then writing the results back into Salesforce. This approach was often time consuming and expensive. But now with Data Pipelines, you can do it all natively, securely, and more quickly in Salesforce. Data Pipelines simplifies the process of consolidating, aggregating, and calculating results based on CRM data and external data. It ensures rapid updates that give your CRM users the latest and most complete picture of customer activity.
products:
  - Cross Cloud
release: "264"
---
# What Can I Do with Data Pipelines?

Before Data Pipelines, companies often resorted to exporting data, enriching it in external systems, and then writing the results back into Salesforce. This approach was often time consuming and expensive. But now with Data Pipelines, you can do it all natively, securely, and more quickly in Salesforce. Data Pipelines simplifies the process of consolidating, aggregating, and calculating results based on CRM data and external data. It ensures rapid updates that give your CRM users the latest and most complete picture of customer activity.

With Data Pipelines, you can:

- Transform and aggregate Salesforce data quickly and at scale. Use clicks, not code, to perform simple-to-complex calculations on your data. Calculate totals and create aggregations to help your employees understand customer activity across millions of records.
- Enrich your Salesforce data with external data to complete the picture of customer activity. Data Pipelines provides numerous connectors that make it easy to access the data held in external systems. Use the connectors to connect and regularly sync external data from these systems, and then prepare the external data to fit into Salesforce objects.
- Complete data projects faster, without implementing complex external infrastructure for common data sync and clean-up needs. Using Data Pipelines, you can configure typical data preparation tasks quickly and without purchasing or integrating multiple external tools.
- Improve your data quality. Use the machine learning and clean-up tools available in Data Pipelines.

To illustrate the power of Data Pipelines, let’s check out a sample use case. Your organization wants to provide premium service to larger accounts. To enable sales and customer support reps to identify your largest customers, you want to display the lifetime spend for each account on Salesforce’s Account details page. You also want to display how happy your customers are with your business, based on a Google Analytics survey that you previously sent out. With lots of customers, you’re hoping there’s an easy way to determine customer sentiment from among 20,000 comments. Well, you’re in luck! To calculate total lifetime spend, you can use Data Pipelines to build a recipe that aggregates all opportunity amounts for each account. The recipe pulls this data from two Salesforce objects: Opportunity and Opportunity Line Item. You also pull in customer survey comments from Google Analytics. The recipe uses machine learning to automatically detect the general sentiment of each customer’s comments and attaches a sentiment to each account. The recipe writes the results to a custom Salesforce object.

![The recipe extracts opportunity data from Salesforce and survey responses from Google, transforms the data, and writes it all to a custom Salesforce object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_use_case_recipe.png)

To display the total lifetime spend and sentiment for each account, you then build a Lightning widget in the Account details page.

![The Lightning component in the Account details page shows lifetime spend andsentiment for the account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_account_details_enrichment.png)

Did you notice that there was no mention of code? That’s right, Salesforce Data Pipelines provides an intuitive user interface that allows you to make simple clicks to tackle complex tasks.