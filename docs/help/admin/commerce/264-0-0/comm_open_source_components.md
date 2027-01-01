---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e27178134dabb32d6fee1e392cbafe88623026efd7af7008e18b1708647340
title: Open Source Components for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_open_source_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_open_source_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62983ab38521c02849b84d52ac54ee3139ba0b35ebd2e00927a98d6f165eef89
description: Open source components offer editable source code for standard B2B store components. Use an open source component to enhance the component or customize it to meet your requirements without having to rebuild the entire component.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Open Source Components for B2B Stores

Open source components offer editable source code for standard B2B store components. Use an open source component to enhance the component or customize it to meet your requirements without having to rebuild the entire component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The source code is available in a public Git repository. You can clone it and customize the components using familiar tools like Salesforce Developer Experience (Salesforce DX) and Visual Studio Code (VS Code).

Deploy your changes using standard Salesforce DX workflows. Customized components appear in Experience Builder under the Open Source section. You can replace the standard component with your custom version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Test your changes in a sandbox environment before publishing them to the production environment.

Component Updates

Salesforce pushes upgrades to open source components to the same Git repository where the original open source components are stored. You can choose when to pull in the latest upgrades. If you upgrade, you must manually merge your custom changes.

#### See Also

- [Customize B2B Store Components Using Open Source Components](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-open-source-components.html)