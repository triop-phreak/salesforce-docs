---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5fe8095893d850754522f0ca12acb513f8a35104abf319427f79b6e5ebcd8b9
title: Marketing Cloud Sends to Campaigns or Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_marketing_cloud_sends_to_campaigns_or_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_sends_to_campaigns_or_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18e97b9fd7df7d1eda0927cb1d2beab8e2d52e714bb5ae736f1b2b3f24f4063
description: Use this Marketing Cloud Connect for Marketing Cloud Engagement feature to create a Salesforce Send Definition and send to Salesforce campaigns or reports in Engagement. Reports must contain Contact ID, ContactID, Lead ID, or LeadID fields. Store reports in a custom Salesforce folder for sending and ensure that the user who executes the send can access the folder. Marketing Cloud Connect doesn’t support sending to joined reports or reports stored in standard Salesforce folders.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Marketing Cloud Sends to Campaigns or Reports

Use this Marketing Cloud Connect for Marketing Cloud Engagement feature to create a Salesforce Send Definition and send to Salesforce campaigns or reports in Engagement. Reports must contain Contact ID, ContactID, Lead ID, or LeadID fields. Store reports in a custom Salesforce folder for sending and ensure that the user who executes the send can access the folder. Marketing Cloud Connect doesn’t support sending to joined reports or reports stored in standard Salesforce folders.

Send to up to 10 Salesforce campaigns or reports in Engagement.

1. In Engagement, go to Email Studio.
2. Click **Salesforce Send Emails** under Interactions.
3. Click **Create**.
4. Enter a name and description for the email.
5. Select an email to send.
6. Select a send classification.
7. Click **Edit Recipients**.
8. Add Salesforce reports, campaigns, or data extensions to the **Targeted** recipient list.
9. Select a report, campaign, or data extension from the lookup window.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip To return all reports or campaigns, leave the search field blank and click **Find Now**.
10. Add Salesforce reports, campaigns, or data extensions to the **Exclusions** list if needed.
11. Save the recipients list.
12. Save the Salesforce send definition.
    
    The Salesforce send definition is created.
13. In Engagement, go to Email Studio.
    
    Any changes made to an email after you’ve scheduled a send are reflected in your scheduled send.
14. Click **Salesforce Send Emails** under Interactions.
15. Select a Salesforce send definition.
16. Click **Send**.
17. Select the date and time to start the send.
18. Certify that all recipients have opted to receive the email.
19. Click **Send**.
    
    The send is complete.

#### See Also

- [Send an Email](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_email.htm&language=en_US)
- [Send Flow](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_flow.htm&language=en_US)
- [Interactions](https://help.salesforce.com/s/articleView?id=mktg.mc_es_interactions.htm&language=en_US)
- [Salesforce Data Extensions in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_salesforce_data_extensions.htm&release=264.0.0&type=5 "A data extension is a table that contains your data. With Marketing Cloud Connect for Marketing Cloud Engagement, push tracking data from Engagement back to your Sales or Service Cloud orgs using a Salesforce data extension (SFDE). Push any tracking data for emails sent to SFDE audiences using Salesforce Sends to the Salesforce Contact or Lead record in the connected org. An SFDE can use the same Engagement segmentation and filtering tools as a standard data extension. Data extensions created from sends to reports or campaigns have a hard-coded retention policy of 5 days.")