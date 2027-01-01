---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0def1376a45ce044761c2902ef36bf534e186e583d420ed4a6ac9fcc27f03f7
title: Add Knowledge Pages to Enhanced LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_add_knowledge_pages_lwr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_add_knowledge_pages_lwr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a2a449159e0ee8cba8c6adba226c179fc430bac1ce6a344433d72d13f4e053
description: Help users self-serve and find solutions quickly with the Knowledge Detail, List, and Related List pages in enhanced LWR sites. Create Knowledge pages and show users your published knowledge articles from your enhanced LWR Self-Service Portal.
products:
  - Service Cloud
release: "264"
---
# Add Knowledge Pages to Enhanced LWR Sites

Help users self-serve and find solutions quickly with the Knowledge Detail, List, and Related List pages in enhanced LWR sites. Create Knowledge pages and show users your published knowledge articles from your enhanced LWR Self-Service Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you add Knowledge to your Self-Service Portal:

- Make sure Knowledge is enabled
- Create an enhanced LWR site
- Enable **Allow guest users to access public APIs** in the site’s Administration workspace, under preferences to give access to guest users

1. In Setup, from the Quick Find box, enter Digital Experiences, and then select **Sites**.
2. Find your enhanced LWR site and select **Builder**.
3. Under Pages, select **New Page**.
4. Select **Object Pages** as the page type.
5. Under Objects, select **Knowledge**.
    
    Three Knowledge pages are created: Detail, List, and Related List.
    
    ![Three new Knowledge object pages created success screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_pages_lwr.png)
6. Select **Create**.

Now that your Knowledge pages are created, add components and customize them.