---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 895586d22a7fed2a14dd895ca3da31f16c9dcfbccfa304b0a6f5d7e36481a937
title: Create Localized Email Templates in Your Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_buyermessaging_createlocalizedtemplates.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_buyermessaging_createlocalizedtemplates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e2ebfb810000fdaf5ea390e586f2fd08f770719b5b62212cf71132cc93f29e6
description: You can send custom Welcome, Order Confirmation, and Abandoned Cart emails to your customers in any language supported by your B2B store. Create email templates in each language, and then customize the email flows to trigger sending localized emails based on the language the customer selects in the store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Localized Email Templates in Your Store

You can send custom Welcome, Order Confirmation, and Abandoned Cart emails to your customers in any language supported by your B2B store. Create email templates in each language, and then customize the email flows to trigger sending localized emails based on the language the customer selects in the store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Click **Content Manager**.
3. Select your store’s content manager namespace.
4. Clone the email template you want to localize, and edit it.
    
    Update the required fields with text in a language supported by your store, and save your changes. Alternatively, if you want to create an email template, see [Create an Email in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_create.htm&language=en_US).
5. In the Store navigation sidebar, select a store from the **Store** dropdown.
6. Click **Settings** | **Messaging**.
7. Under Email Templates, use the quick actions menu for the email template, and click **Edit Flow**.
    
    ![Screenshot of the Email Template section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_buyermessaging_emailtemplate.png)
8. Click **Edit As a New Version**.
9. Add a decision element in the flow, with an outcome for each language supported by the store.
10. For each path after the decision, select the approporiate email template.
    
    ![Screenshot of an email flow showing templates in different languages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_buyermessaging_emailflow.png)
11. Save your changes and activate the flow.