---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c978531029f727707782037eb788460b1a11fbac444873cc15d121b09e988b48
title: Analyze Survey Responses to Get Sentiment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sentiment_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bb641f7a24921e67fe5195e98ac178fc8a56213d149c7e29fff5eaf10cd9eb8
description: Analyze the sentiment of your customers and get actionable insights to improve it. Sentiment Insights uses the Amazon Comprehend BatchDetectSentiment API with your AWS account to get insights about your customers’ sentiment based on their feedback.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Analyze Survey Responses to Get Sentiment Insights

Analyze the sentiment of your customers and get actionable insights to improve it. Sentiment Insights uses the Amazon Comprehend BatchDetectSentiment API with your AWS account to get insights about your customers’ sentiment based on their feedback.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)

Important Sentiment Insights uses a machine learning (ML) model provided by Amazon Web Services (AWS), built on both publicly available as well as proprietary datasets. As with all ML models, there are potential risks in its deployment, use, and output results. If you have questions about the accuracy, performance, representativeness of the training data with relation to your specific use case, or potential biases embedded in the model, please reach out to AWS for clarity and response.

- **[Create an AWS Account and Assign Permissions](https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_create_aws_account.htm&release=264.0.0&type=5)**  
    Create an Amazon Web Services (AWS) account to use with Sentiment Insights.
- **[Create an External Credential and a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_aws_account_named_credential.htm&release=264.0.0&type=5)**  
    Create an external credential to authenticate the Amazon Web Services (AWS) account that you want to use for analyzing the sentiment of text. Then create a named credential for the external credential.
- **[Enable Sentiment Insights](https://help.salesforce.com/s/articleView?id=xcloud.enable_sentiment_insights.htm&release=264.0.0&type=5)**  
    Set up Sentiment Insights to get actionable insights on customer sentiment based on survey responses.
- **[Create Survey Data Maps for Sentiment Insights](https://help.salesforce.com/s/articleView?id=xcloud.task_sentiment_insights_create_data_map.htm&release=264.0.0&type=5)**  
    Create a data map to use to analyze the sentiment of survey responses.
- **[Use Flow Templates to Get Sentiment Insights](https://help.salesforce.com/s/articleView?id=xcloud.concept_sentiment_insights_flow_templates.htm&release=264.0.0&type=5)**  
    Feedback Management provides two Flow templates that help analyze the sentiment of survey responses. You can use them as is or customize them to suit your needs.
- **[Use a Flow Action to Get Sentiment Insights](https://help.salesforce.com/s/articleView?id=xcloud.task_sentiment_insights_flow_action.htm&release=264.0.0&type=5)**  
    Use the Perform Survey Sentiment Analysis action in Flows to trigger the Amazon Comprehend API. The Amazon Comprehend API uses your survey data map to process survey responses, and creates or updates AI Sentiment Result records with insights about the sentiment of the responses.
- **[Bring Your Own Amazon Account FAQ](https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_bring_your_own_aws_account_faqs.htm&release=264.0.0&type=5)**  
    Get answers to common questions about using Bring Your Own Amazon Account.