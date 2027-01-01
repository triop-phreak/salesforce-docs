---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dedc1af68410eaa9f1d10c55d04b6646d7451b69fc9fb907d738ccdc60d2098
title: Track Satisfaction Across a Customer's Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_customer_lifecycle_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_customer_lifecycle_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58963c59e482b70c8e4442d661457f170645c75e8a151dadb455f78079e4a825
description: Understand how participants feel about your company, product, or service throughout their customer journey by tracking satisfaction metrics with Customer Lifecycle Maps.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Track Satisfaction Across a Customer's Lifecycle

Understand how participants feel about your company, product, or service throughout their customer journey by tracking satisfaction metrics with Customer Lifecycle Maps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Growth license</td></tr></tbody></table>

Use Customer Lifecycle Maps to define stages of participants' engagement with your company or products, and associate NPS or customer satisfaction scores with each stage. Create multiple maps to track different types of participant experiences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note You can see visualizations of satisfaction scores with the Customer NPS Lifecycle Map and Customer Satisfaction Lifestyle Map dashboards in the Customer Lifecycle Analytics app.

Before you create a customer lifecycle map, complete the prerequisites.

- Plan the customer lifecycle stages.
- Create one or more surveys that contain the questions that you want to send to customers at each stage.
- Enable Customer Lifecycle Maps in your org.
- Make sure that you’ve selected an email template for any survey that you're using in a map in the survey's Default Settings.

1. From Setup, in the Quick Find box, enter Survey, then select **Customer Lifecycle Maps**.
2. Click **New Map**.
3. Enter a descriptive name and then press Tab to automatically populate the developer name.
4. Enter a description and select whether you want to track NPS or CSAT as the customer satisfaction metric.
5. Save your changes.
6. Click **New Stage**.
7. Enter a descriptive name and then press Tab to automatically populate the Developer Name.
8. Optionally, enter a description
9. Select the survey and one or more questions to include in the stage. You can select either NPS or rating questions, depending on the map's customer satisfaction metric.
10. To select invitation rules that send the survey, click the action menu for the question and click **Invitation Rules**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can also use the Send Survey Invitation action in Process Builder to automatically send survey invitations during a stage.
11. To add another question, click **Add Question**.
12. To delete a question, click the action menu for the question and click **Remove Question**.
13. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

A telecommunications company uses Customer Lifecycle Maps to track its customers NPS scores. The company sends different questions to customers at five lifecycle stages.

![Sample customer lifecycle map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_customer_lifecycle_maps_example.png)

1. In the Research stage, the company asks customers to rate their onboarding experience.
2. In the Plan Selection / Customization stage, the company asks customers to rate the likelihood that they'd recommend the company to a friend.
3. In the Purchase stage, the company asks customers to rate the likelihood that they'd recommend the product or service they purchased to a friend.
4. In the Usage stage, the company asks customers to rate the likelihood that they'd recommend the company to a friend.
5. In the Renewal stage, the company asks customers to rate their experience in renewing their service.