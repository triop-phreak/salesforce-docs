---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae8888a14b32372cf8cbaf187d31de993a8d24c6e14bbe246a1033182ea2eca9
title: Connect and Deploy the Service to a Knowledge Article
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_connect_and_deploy_the_service_to_a_knowledge_article.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_connect_and_deploy_the_service_to_a_knowledge_article.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aef0a867256a84b2511b247539b03c0229588da60bcc553dde69393cc3988a37
description: This final task connects all the pieces and makes the service visible to your Experience Cloud site.
products:
  - Service Cloud
release: "264"
---
# Connect and Deploy the Service to a Knowledge Article

This final task connects all the pieces and makes the service visible to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR </a>Experience Cloud Sites</td></tr></tbody></table>

1. Return to your service’s configuration page in the Unified Catalog app.
2. Under Configuration, click **Intake Form**. Select the Screen Flow you built in [Build the Intake Form](https://help.salesforce.com/s/articleView?id=service.knowledge_build_the_intake_form.htm&release=264.0.0&type=5 "This task guides you through building the user-facing form for your service.").
3. Click **Fulfillment**. Select the Autolaunched Flow you built in [Build the Backend Automation](https://help.salesforce.com/s/articleView?id=service.knowledge_build_the_backend_automation.htm&release=264.0.0&type=5 "This task guides you through building the automated process that runs after the user submits the form. This flow uses the submitted data to perform actions.").
4. Activate the service.
5. Create a Product record to represent your service and ensure the Active checkbox is selected.
6. Navigate to the target Knowledge Article record.
7. In the Linked Articles related list, associate the Product record with the article.
8. From Experience Builder, navigate to your Knowledge Detail page (for Aura or LWR sites).
9. Drag the Knowledge Article and Service Process component from the Components panel onto your page layout.
10. **Publish** your site.