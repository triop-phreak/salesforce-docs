---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc9f465d36cc2d1d6f5c6bda4bf83d040907ff9c921eb5ee8fe1cb2e1290ab6e
title: Set Up AI Relationship Research
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19d863bbef0a4918c8c40f9acf62fda6bd54497f6f29c5181d332490c8b07492
description: Setting up AI Relationship Research is a four-stage process. The setup process includes preparing your org with the required features and licenses, assigning the correct permission roles to admins and users, configuring the product to research the right objects from the right data sources, and placing the component on the record pages where your users work.
products:
  - Cross Cloud
release: "264"
---
# Set Up AI Relationship Research

Setting up AI Relationship Research is a four-stage process. The setup process includes preparing your org with the required features and licenses, assigning the correct permission roles to admins and users, configuring the product to research the right objects from the right data sources, and placing the component on the record pages where your users work.

The optional steps such as creating a Data Library and search retrievers are only required if you want to enable web search or Data 360 as research sources.

![airr\_setup\_workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-ai_relationship_research-264-0-0-production-enus/5f4d7123-3cc7-401a-9150-940c0b1a9b40/ai_relationship_research/images/airr_setup_workflow.png)

- **[Prepare Your Org for AI Relationship Research](https://help.salesforce.com/s/articleView?id=xcloud.airr_prep_your_org.htm&release=264.0.0&type=5)**  
    Before you configure AI Relationship Research, complete these steps to make sure that your org has the required features enabled.
- **[Assign AI Relationship Research Permissions](https://help.salesforce.com/s/articleView?id=xcloud.airr_assign_permissions.htm&release=264.0.0&type=5)**  
    Assign the correct permission set to each user based on whether they set up AI Relationship Research or use it on record pages.
- **[Configure AI Relationship Research](https://help.salesforce.com/s/articleView?id=xcloud.airr_configure.htm&release=264.0.0&type=5)**  
    Configure AI Relationship Research by selecting the Salesforce objects to research, the data sources to use, and the relationship types to prioritize.
- **[AI Relationship Research Source Objects](https://help.salesforce.com/s/articleView?id=xcloud.airr_source_objects.htm&release=264.0.0&type=5)**  
    Source objects define which CRM data AI Relationship Research searches when it generates relationship insights for a research anchor object. Choose from a set of standard source objects delivered for each anchor object, and add your own custom objects to extend research to the data that's unique to your business.
- **[Secondary Research Data Validation for Leads and Contacts](https://help.salesforce.com/s/articleView?id=xcloud.airr_secondary_research_validation.htm&release=264.0.0&type=5)**  
    Secondary research data validation checks the employer information on your Contact and Lead records against the employer that AI Relationship Research discovers through research, and flags any discrepancy so that users can keep the current value or apply the discovered one.
- **[Add AI Relationship Research to Lightning Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.airr_add_to_record_pages.htm&release=264.0.0&type=5)**  
    After you configure AI Relationship Research, add the relationship graph component to the Lightning Record Pages where your users work.