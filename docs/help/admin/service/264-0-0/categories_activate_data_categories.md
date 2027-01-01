---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89fdb9d924f63f8321e349df27cfa7a09f06d0a3b438d49cd9b75e7669677502
title: Activate Data Categories on Your LWR Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/categories_activate_data_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.categories_activate_data_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c1b930d06a43ac6d1160e65b046dec606d403f4ec03da3c88bfdd647b6305d5
description: Data categories are an organizational structure for your internal knowledge and catalog items, which helps you classify, discover, and show the most relevant article, question, or idea to your users.
products:
  - Service Cloud
release: "264"
---
# Activate Data Categories on Your LWR Site

Data categories are an organizational structure for your internal knowledge and catalog items, which helps you classify, discover, and show the most relevant article, question, or idea to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can’t create data categories in LWR, but you can use previously created data categories to arrange the way information is presented to site users. Only data categories that are exposed to the site are shown on data category pages.

1. From your LWR site in Experience Builder, open Workspaces and click **Data Categories**
2. Click **Category Activation**.
3. Select checkboxes of data categories to apply them to your LWR site.
    
    Selecting a data category group doesn’t select all children in that group, but selecting a child data category auto-selects the parent data category group.
4. Save your work.

After activating data categories, place the Knowledge Article List (Beta) component on your site. The component shows site users knowledge articles related to the data categories you selected if you’re using the default data provider, Self-Service.

If the Knowledge Article List (Beta) component is on the Network Data Category (NDC) detail page, we recommend using the Self Service data provider. If the article list component is on any page other than the NDC page, the Self Service data provider is unavailable, and you must use a different data provider.

#### See Also

- [_Salesforce Help_: Work with Data Categories](https://help.salesforce.com/s/articleView?id=service.category_whatis.htm&release=264.0.0&type=5 "Data categories are used in Salesforce Knowledge (articles and article translations), Ideas, Answers, and Chatter Answers to help classify and find articles, questions, or ideas. You can use data categories to control access to a particular set of articles, questions or ideas.")
- [_Salesforce Help_: Create and Modify Category Groups](https://help.salesforce.com/s/articleView?id=service.categorygroup_create.htm&release=264.0.0&type=5 "Category groups are used by Salesforce Knowledge (articles), answers (questions), or ideas. In all cases, category groups are containers for individual data categories. For example, a Contracts category group sometimes contains Fixed Price, Cost Reimbursement, and Indefinite Delivery categories.")
- [_Salesforce Help_: Standard Components for LWR Templates](https://help.salesforce.com/s/articleView?id=experience.networks_byo_lwr_components.htm&type=5&language=en_US)