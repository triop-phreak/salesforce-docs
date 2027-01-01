---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83242330158447fa351c14fb159849167b5307456475feb3d6b179a86483f1a8
title: Add the Knowledge Article Component to Enhanced LWR Knowledge Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_add_knowledge_article_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_add_knowledge_article_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 763152e74539ba44c653da1ac9304913a075d7eb89dbfd8e3024c14e8fb3bb1f
description: To show the right content to your users and to help them self-serve with published knowledge articles, add the Knowledge Article component to your enhanced LWR Knowledge page.
products:
  - Service Cloud
release: "264"
---
# Add the Knowledge Article Component to Enhanced LWR Knowledge Pages

To show the right content to your users and to help them self-serve with published knowledge articles, add the Knowledge Article component to your enhanced LWR Knowledge page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you add the Knowledge Article component to your self-service site:

- Make sure Knowledge is enabled
- Create an enhanced LWR site
- Publish a knowledge article that is visible to site users
- Enable **Allow guest users to access public APIs** in the site’s Administration workspace, under preferences, to give access to guest users

1. In Setup, from the Quick Find box, enter Digital Experiences, and select **Sites**.
2. Find your enhanced LWR site and select **Builder**.
3. Go to the Knowledge Detail page.
4. From the Components tab, drag and drop the Knowledge Article component to your Knowledge Detail layout.
    
    ![Knowledge Article component highlighted on the Knowledge Detail page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/self_service_knowledge_article_component.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note If you have at least one knowledge article published, the component shows with an article’s fields and content. Otherwise, the component is empty.
5. Configure how the content is shown, such as whether the field names are shown or hidden.
    
    ![Knowledge Article settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/self_service_knowledge_article_settings.png)
6. Publish your changes.