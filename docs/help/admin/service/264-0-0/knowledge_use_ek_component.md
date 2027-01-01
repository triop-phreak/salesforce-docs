---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59964fcbb9c735b7203aef8cbbbbe8d66e8e0dbec42e26061cf527c25870bc46
title: Use the Enterprise Knowledge Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_use_ek_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_use_ek_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5947ef5ada454c01047f6e15f7132fafaec600157ad971e07949ceaf4b500b4b
description: The Enterprise Knowledge component connects your team to your knowledge base, making it easy to access the information they need. In the Service Console, service reps can search for and attach relevant articles to cases and other records. It offers a streamlined search across all internal and external sources, presenting the content in a uniform ‌format, regardless of its origin or type.
products:
  - Service Cloud
release: "264"
---
# Use the Enterprise Knowledge Component

The Enterprise Knowledge component connects your team to your knowledge base, making it easy to access the information they need. In the Service Console, service reps can search for and attach relevant articles to cases and other records. It offers a streamlined search across all internal and external sources, presenting the content in a uniform ‌format, regardless of its origin or type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

In the Enterprise Knowledge component, you can quickly find the relevant articles and perform these actions.

## Search relevant articles

To search knowledge articles, use the search box in the component. After you type at least three characters, search suggestions appear in these groups.

- **Top Articles** lists articles that match the text that you enter. Select an article to open it.
- **Recent Searches** lists search terms that you used previously. Select a recent search to run that search again.
- **Recent Articles** lists articles that were recently searched by the user.

After you run a search, results show article titles and short snippets, with your search keywords highlighted to help you quickly spot the most relevant content. If you have set your language preference, search results return Salesforce Knowledge articles that match your language, while harmonized unstructured content results include matching records in all available languages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The search results are based on the search query configuration that is set up for your Enterprise Knowledge component.

## View Agentforce answers

If your admin selected **Show Article Suggestions on Page Load** for the Enterprise Knowledge component, you see suggested articles and an Agentforce Answer as soon as you open a case. Otherwise, ask Agentforce a question in the component to get an answer based on your Enterprise Knowledge articles. To dig deeper into an answer, click **Ask Follow-Up** in the Agentforce Answer section. The Agentforce panel opens and your conversation is transferred there, where you can continue asking questions to refine the response or get more details.

![A case record page showing the Agentforce Answer section on the Enterprise Knowledge component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/ek_agentforce_ask_followup.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Agentforce Answers are AI-generated and might be inaccurate or incomplete. Review the answer and the cited source articles before you act on the answer or share it with a customer.

## Preview articles

You can hover over an article title in the search results to preview its content.

## Engagement actions

You can attach or remove knowledge articles from records by using the dropdown menu next to each article. Salesforce standard knowledge articles attached to cases appear in the Standard Knowledge Articles related list and external harmonized content from Data 360 appears in the Enterprise Knowledge Articles related list.

## Open the component in a new window

To open the Enterprise Knowledge component in a new window, click the pop-out in a new window icon. However, you can't attach the article to the record from the new window. You can attach the article to the record from the Enterprise Knowledge component on the record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Wait for Agentforce to finish generating answers before you click the pop-out in a new window icon. If you open the component in a new window while Agentforce is processing, answers might not appear or behave as expected.