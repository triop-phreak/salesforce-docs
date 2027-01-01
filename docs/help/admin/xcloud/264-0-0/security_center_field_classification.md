---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096fd4cef2c565da3d69c8fe52400293427d7eab74cba9944d0a96fb3cf51dea
title: Classify Fields in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_field_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b22c64f5d13488b4d12575ae743100311a60b63ec1d43b7686b35aa6aeb1b727
description: Security Center’s Field Classification tool lets you assign and manage sensitivity level and other classifications for fields, individually or in bulk, across all objects in an org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Classify Fields in Security Center

Security Center’s Field Classification tool lets you assign and manage sensitivity level and other classifications for fields, individually or in bulk, across all objects in an org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

Easily identify which fields potentially contain sensitive or regulated data and who is responsible for that data. Maintain classifications to identify security risks, optimize data governance, spot trends, and make sure your org ecosystem meets audit and regulatory requirements. Review classifications as org data evolves or policies are updated, and address unclassified fields, which might indicate a compliance gap or audit risk.

When classifying fields, you can view all objects or individual objects, and filter and sort fields by classification attributes, such as fill rate, compliance category, and sensitivity level. A color-coded progress bar shows the distribution of all org fields across sensitivity levels, including unassigned fields. Hovering over a segment shows the level description and field count.

![Security Center Field Classification feature showing classified fields with filter options pinned to the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_field_class_with-filters.png)

- **[Field Classification Attributes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_attributes.htm&release=264.0.0&type=5)**  
    Before you classify fields, customize your Fields view, or filter the Fields list, make sure you understand the field classification attributes.
- **[Customize Your Field Classification Fields List](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_customize.htm&release=264.0.0&type=5)**  
    Select the field attributes you need to see on the Fields list and remove the ones you don't. Object, Field, and Sensitivity Level attributes are always visible, but you can add, arrange, and remove others to get the view you want.
- **[Calculate Fill Rates for Salesforce Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_fill_rates.htm&release=264.0.0&type=5)**  
    Field fill rates help identify which fields are filled on object records and how actively and consistently they're filled. Use fill rates to prioritize high-use fields to classify and identify fields that aren't used.
- **[Classify Object Fields by Security Level, Compliance, and Other Attributes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_classify_fields.htm&release=264.0.0&type=5)**  
    Select objects whose fields you want to classify according to predefined attributes, such as sensitivity level, compliance category, and field usage. Classify fields individually or in bulk.
- **[Field Classification Filters and Use Cases](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_filters.htm&release=264.0.0&type=5)**  
    Field Classification's advanced filters let you focus on the fields that matter, whether you're trying to identify high-traffic fields that carry real compliance risk or flagging empty fields that go unused and can be deprecated.
- **[Filter the Fields List by Classification Attributes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_filter_fields.htm&release=264.0.0&type=5)**  
    Filtering the Field Classification tool's Fields list by classification attributes lets you narrow the list of fields you're working with and analyze your field security posture more efficiently. Filter by object and field attributes, and adjust field fill rate calculations.
- **[Field Classification Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_considerations.htm&release=264.0.0&type=5)**  
    Make sure you understand these considerations for classifying fields and configuring the Field Classification Fields list.