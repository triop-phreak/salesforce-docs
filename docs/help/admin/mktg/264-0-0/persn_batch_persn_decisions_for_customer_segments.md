---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d6064f97835fd3058d8aea44f1fc67285222ff46a9b344593444c9d1edcfd13
title: Batch Personalization Decisions for Customer Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persn_batch_persn_decisions_for_customer_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persn_batch_persn_decisions_for_customer_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11dffed4f9afd133c47b9cab1433649a05edf9fcb766f2241c3b52e0666d5cc8
description: With Batch Personalizations, you can create personalized decisions for a Data 360 segment and save the decisions to Data Model Objects (DMO) in Data 360. You can then send the batch personalization output to other platforms like Marketing Cloud Engagement (MCE), Google Cloud Platform (GCP), Amazon S3, and Azure to power your cross-channel marketing campaigns. For example, using Data 360, Salesforce Personalization, and MCE, you can use recommendations created for a Data 360 customer segment in MCE emails to notify your customers about an upcoming year-end sale.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Batch Personalization Decisions for Customer Segments

With Batch Personalizations, you can create personalized decisions for a Data 360 segment and save the decisions to Data Model Objects (DMO) in Data 360. You can then send the batch personalization output to other platforms like Marketing Cloud Engagement (MCE), Google Cloud Platform (GCP), Amazon S3, and Azure to power your cross-channel marketing campaigns. For example, using Data 360, Salesforce Personalization, and MCE, you can use recommendations created for a Data 360 customer segment in MCE emails to notify your customers about an upcoming year-end sale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Professional</strong>, and <strong>Developer</strong> editions with <span>Data 360</span>.</td></tr></tbody></table>

To create and use batch personalization decisions in external systems like MCE, make sure you perform these tasks.

- In Data 360, configure the segment of users that you want to target. For example, build a segment on unified individuals who made a purchase during the previous year-end sales.
- In Salesforce Personalization, configure a personalization point that you want to evaluate the segment against. For example, create a personalization point to provide recommendations on products that are eligible for the year-end sale.
- In Salesforce Personalization, create a batch personalization for the targeted segment and personalization point. When you run a batch personalization, the output is saved to a batch personalization output DMO in Data 360.
- In Data 360, create a DMO activation for the batch personalization output DMO and select the target system (like MCE or S3) to send your output to.
- In the external system, leverage batch personalization output attributes to power your campaign. For example, in MCE, you can use AMPscript to include batch personalization output attributes to compose your campaign messages. For sample Ampscript templates, see [Sample AMPscript Templates for Batch Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/batch-persnl-sample-templates.html).

- **[Create a Batch Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_batch_persnl.htm&release=264.0.0&type=5)**  
    Create and configure a batch personalization to generate personalization decisions for a customer segment.
- **[Understanding the Batch Personalization Output DMO](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_understand_batch_persnl_output_dmo.htm&release=264.0.0&type=5)**  
    When a batch personalization is run, it creates a related decision output DMO in Data 360. The DMO stores the decision payload along with other details related to the batch personalization.
- **[Create DMO Activation Against a Batch Personalization Output DMO](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_dmo_activation_against_output_dmo.htm&release=264.0.0&type=5)**  
    To send the output of a batch personalization to other systems like MCE, create a corresponding DMO activation in Data 360.
- **[Batch Personalization FAQs](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_persnl_faqs.htm&release=264.0.0&type=5)**  
    Answers to your questions about Batch Personalizations for Salesforce Personalization.

#### See Also

- [_Salesforce Help:_ Create Segments in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5&language=en_US)
- [_Salesforce Help:_Activation and Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_activation.htm&type=5&language=en_US)
- [Batch Personalization Output DMO](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/batch-personalization-output-dmo.html)
- [Create a Batch Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_batch_persnl.htm&release=264.0.0&type=5 "Create and configure a batch personalization to generate personalization decisions for a customer segment.")
- [Sample AMPscript Templates for Batch Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/batch-persnl-sample-templates.html)