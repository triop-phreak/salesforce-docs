---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a150c75dd91888b8c54dc94a68aeef11388f3171ba72af74938990957e19dafb
title: Add Classifiers to Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_add_classifiers_to_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_add_classifiers_to_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9db33cf6f62652f87b1f4f9222ef71c8c014c58550856e51d170daebe73e5c68
description: The final step in configuring Return Insights is to add classifiers to flow.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Add Classifiers to Flow

The final step in configuring Return Insights is to add classifiers to flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Flows**.
2. Select **Analyze Returns**.
3. Click the **Add Classifier** component.
    
    ![flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/classifiers_flow_insights.png)
4. Click **\+ Add assignment**.
5. Select **Classifier** for the Variable and **Add** for the Operator.
6. For Value, add the classifier text. For example, damaged or too small.
    
    ![classifier text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/edit_assignment_classifiers.png)
7. Click **Done**.
8. Click **Save As**, and then click **Save**.
9. Click **Activate**.

#### See Also

- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")