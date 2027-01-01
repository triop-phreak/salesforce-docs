---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c035e07e9623d3fdaeb0cbf58104eaaeaaa5e92968c0ce3c2b4012b17f53fee0
title: Redeem Points to Members Using Redemption Process (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/redemption_process_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.redemption_process_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcaa466dd6b8c1f4a931a5de157d4a5be640484196fee76abd4dbabc70b933d8
description: For example, admins of an airline create a business flow to redeem points to members based on the class of ticket purchased.
products:
  - Loyalty Management
release: "264"
---
# Redeem Points to Members Using Redemption Process (Example)

For example, admins of an airline create a business flow to redeem points to members based on the class of ticket purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

- **[Create a Decision Table](https://help.salesforce.com/s/articleView?id=xcloud.create_redemption_chart_using_decision_table.htm&release=264.0.0&type=5)**  
    Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or custom metadata type that the decision table must read. Select one or more output fields. The output fields contain the values that provide the outcomes.
- **[Create a Dataset Link](https://help.salesforce.com/s/articleView?id=xcloud.create_a_dataset_link.htm&release=264.0.0&type=5)**  
    A decision table can decide the outcome for object records specified as dataset links. A dataset link defines a mapping between a decision table’s input fields and fields in a source object.
- **[Use Decision Table in Flow to Redeem Points](https://help.salesforce.com/s/articleView?id=xcloud.decision_table_in_flow_to_redeem_points.htm&release=264.0.0&type=5)**  
    Learn how to use decision table in flow to redeem the points.