---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab56b30b0a8a3b89efa3769de1434a659e15ef3b1f7b47c8f22908e684d1b55a
title: Cross-Object Field History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_cross_object_history_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac2838946265b977dd53b71ad75e83f1cc5a9bb3ebd96aa9c2837c56d5944c10
description: Users can monitor and audit record changes across multiple related objects by using Cross-Object Field History. Eliminate the hassle of checking each record individually by providing a single view of changes across related objects. Derive inferences effortlessly by viewing the consolidated changes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Cross-Object Field History

Users can monitor and audit record changes across multiple related objects by using Cross-Object Field History. Eliminate the hassle of checking each record individually by providing a single view of changes across related objects. Derive inferences effortlessly by viewing the consolidated changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

The Cross-Object Field History feature is best suited for complex data models, such as those used for Know Your Customer (KYC) and Business Relationship Plans. For example, underwriters can track changes to loan applications and related records from the prior review. Cross-Object Field History uses the platform's Field History Tracking to monitor changes to fields in each record.

Specify the objects to be tracked in the Cross-Object Field History Builder. This tool, similar to the Actionable Relationship Center, is used to establish relationships between related objects and provides greater flexibility in visualizing these relationships during the initial configuration.

By setting up objects to be tracked for field changes, users can easily identify key updates made by different users and monitor changes across multiple objects. With the Cross-Object Field History Lightning web component, users don't need to manually reviewing each record.

- **[Editions and Permissions for Cross-Object Field History](https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_permissions.htm&release=264.0.0&type=5)**  
    Review the supported products, editions, and permissions for Cross-Object Field History. Then learn how your product handles permissions and how to assign them.
- **[Considerations for Working with Cross-Object Field History](https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_field_history_considerations.htm&release=264.0.0&type=5)**  
    Go through the considerations and limitations before you turn on Field History Tracking to use the Cross-Object Field History in your Salesforce org.
- **[Enable Cross-Object Field History](https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_enable_cross_object_field_history.htm&release=264.0.0&type=5)**  
    To create object relationship graphs and configure Cross-Object Field History, enable it in setup.
- **[Create a Cross-Object Field History Graph](https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_create_graph.htm&release=264.0.0&type=5)**  
    Create a graph to show how records relate to each other.
- **[View Record and Related Record Changes with Cross-Object Field History](https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_add_lwc_component.htm&release=264.0.0&type=5)**  
    Use the Cross-Object Field History Lightning web component to track and show changes across multiple related objects and fields in a single, unified view.