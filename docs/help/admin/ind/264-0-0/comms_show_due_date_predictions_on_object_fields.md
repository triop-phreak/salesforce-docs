---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301073efaeea5e8eb2319285bbc20007f8c47f739d970d4f494cce4cce336247
title: Show Due Date Predictions on Object Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_show_due_date_predictions_on_object_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_show_due_date_predictions_on_object_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8808a703435391cd41004dc4cb8e1d4b90451785b930798065ce91794960f697
description: See your generated predictions contextually in record fields.
products:
  - Communications
release: "264"
---
# Show Due Date Predictions on Object Fields

See your generated predictions contextually in record fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence and CRM for Comms Admin licenses</td></tr></tbody></table>

1. Configure an output connector with an object and field to store the prediction. For more information, see [Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&type=5&language=en_US).
2. Add an output node as the last node in the Get Predicted Order Completion Duration recipe and configure the node to use the output connector that you created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Salesforce output connectors don’t support the insert, update, or upsert of data to the Quote Line Item object.