---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a5f3380dc530b69f20411cec73a78492fa3987bd03d9059e399a4200089d0ad
title: Add the Action to the CRM Analytics Dataset Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_link_wave_field_to_opportunity_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_link_wave_field_to_opportunity_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45902e7c8b9cef415c8f01240a0541bb214d2e86692d750469a0ba9deaa64b53
description: When you add the Update Opportunity action to the Opportunity Name field in the Opportunities dataset, you specify which dimension shows the action menu. You also specify the dataset field that contains the Salesforce record ID. The ID identifies both the Salesforce object and the record.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add the Action to the CRM Analytics Dataset Field

When you add the Update Opportunity action to the Opportunity Name field in the Opportunities dataset, you specify which dimension shows the action menu. You also specify the dataset field that contains the Salesforce record ID. The ID identifies both the Salesforce object and the record.

![The image shows an opportunity record linked to the corresponding opportunity record in an Analytics table via the opportunity ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_dashboards_SFDCWaveIntegration.png)

1. Edit the dataset.
    
    ![The Configure Actions button appears at the top of the dataset edit page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dataset.png)
2. Click the Configure Actions button (![Configure Actions button that appears at top of dataset edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_configure_actions_button.png).
3. In the left pane, select the dataset field where you want the action menu to appear.
    
    ![After you select a dimension, you can start configuring the action in the right pane.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_config_select_dim.png)
4. In the Record ID Field, select **Opportunity Id**, which is the dataset field that contains the record ID of the Opportunity object.
5. In Display Fields, select the dataset fields to show if multiple records match the action. Users can review this information to determine which Salesforce record to perform the action on. To help users identify the correct opportunity record, show Opportunity ID, Opportunity Name, Opportunity Owner, and Account Name.
6. To enable users to perform actions on a Salesforce record, select **Perform Salesforce actions** and then select **Choose actions**.
7. Select **Update Opportunity**.
    
    ![The Update Opportunity action appears in the list of available actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_action_custom_select.png)
8. Click **Save**.