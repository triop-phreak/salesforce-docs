---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 980ef03d9ff810b6d2bb24dd0adc782e816b89c7409a297e5d4b9556cf0edf31
title: Sharing for Lightning Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf52a116746b7f3a20793e55db5ef9c0799273868dc642b417900463cd0e78bd
description: Control access to knowledge articles in Lightning Experience with organization-wide defaults, owner role hierarchy-based access, and sharing rules.
products:
  - Service Cloud
release: "264"
---
# Sharing for Lightning Knowledge

Control access to knowledge articles in Lightning Experience with organization-wide defaults, owner role hierarchy-based access, and sharing rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Unlike Knowledge in Salesforce Classic, where article sharing is based on data categories, Lightning Knowledge sharing is based on fields within the article. You can create rules to modify access to articles based on most standard and custom fields, including the record type field. For example, allow one group of users to see only FAQs, but let other users see multiple record types like FAQs, product information, and training articles. Or, share articles with a team of reviewers when the Review Status field is “Needs Review”, if you have such a field.

- **[Choose the Sharing or Access Model for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_sharing_setup.htm&release=264.0.0&type=5)**  
    The standard Salesforce sharing model contrasts with the default for Knowledge, which uses data categories to control access beyond object permissions. When you use standard sharing, data categories no longer control record access. Your knowledge base continues to use data categories to classify articles. Data categories affect searches and queries and can be used as filters.
- **[Sharing Considerations for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_sharing_considerations.htm&release=264.0.0&type=5)**  
    Sharing gives you control and flexibility to set access to articles with organization-wide defaults, owner-based sharing, and criteria-based rules. Sharing is just one piece of the puzzle. It works with object permissions, app permission such as viewing draft articles, administrator access, and whether the article is available internally, externally, or publicly. Keep these considerations in mind when you plan your sharing model.