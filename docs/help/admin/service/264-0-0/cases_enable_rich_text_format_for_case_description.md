---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07ddb8d2db3e8ac65f0331d951aeaa59ea366b8c32f9976f5cf6417945078ce6
title: Enable Rich Text Format for Case Description (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_enable_rich_text_format_for_case_description.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_enable_rich_text_format_for_case_description.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405f4d11e4b49114d6c16c3f98b9818ea40f3944777a32de47d07517e142db01
description: Let support reps add rich text features, such as bullet points and screenshots, to their case descriptions.
products:
  - Service Cloud
release: "264"
---
# Enable Rich Text Format for Case Description (Beta)

Let support reps add rich text features, such as bullet points and screenshots, to their case descriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Rich Text for Case Descriptions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

1. From Setup, in the Quick Find box, enter Support Settings, and then select **Support Settings**.
2. Select the Setup link beside **Rich Text for Cases Description** .
3. The Rich Text for Case Description window opens. Enable the **Rich Text for Case Description** toggle.
4. Verify that the DescriptionRichText field is visible in the Object Manager.
5. You need to migrate the data from the old case description field to the new RTA field.
6. Enable Rich text for Salesforce-provided features.
7. Add the Rich Text for Case Description component to your case record page layouts using the Lightning App Builder.
8. If you have any customisations that involve the old case description field, ensure those customisations use the new field.

- **[Migrate Case Description Field Values](https://help.salesforce.com/s/articleView?id=service.cases_migrate_case_description_field_values.htm&release=264.0.0&type=5)**  
    When the RTA field is active, your historical data still lives in the old plain text field. To give your support reps a single, unified view of the case record, write the code for and run a migration job.