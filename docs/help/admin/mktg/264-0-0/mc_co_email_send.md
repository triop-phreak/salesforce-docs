---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bf3bd4e73070227c58881c5a7ded673d407fb277e26f180929ae2fe44815cb7
title: Email Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_email_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_email_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af28020079d26a699a3d7ff8ee995e294feefcddadcaf6451ab12ea04db71689
description: Integrated users send Marketing Cloud Engagement emails through the Sales or Service Cloud with Marketing Cloud Connect. Send single emails to leads, contacts, and person account records, or send to a list through campaigns and reports.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Email Sends

Integrated users send Marketing Cloud Engagement emails through the Sales or Service Cloud with Marketing Cloud Connect. Send single emails to leads, contacts, and person account records, or send to a list through campaigns and reports.

## Send from Sales or Service Clouds

Send emails from any of the following:

- Running User: the person currently logged in to Salesforce.
- Record Owner: the user who created the record as the sender.
- Org-wide Email Address: a list of users in the Sales or Service Cloud whose email address qualifies as a possible sender.
- Send Classification: uses the sender profile associated with it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Ensure that all default sender profiles, delivery profiles and send classifications aren’t deleted or renamed. Marketing Cloud Connect must recognize Default Commercial and Default Transactional send classifications.

The first time a message is sent through Marketing Cloud Connect to a contact, lead, or person account from Sales or Service Cloud, that recipient is added to the All Subscribers list in Engagement. For example, when an Engagement email is sent from Sales Cloud to a report containing contacts, those contacts are added to the All Subscribers list. The Engagement status for that subscriber is set to Active in the All Subscribers list.

Also, the first time a message is sent through Marketing Cloud Connect to a contact, lead, or person account from Sales or Service Cloud, a unique Engagement subscriber key is created to identify that individual based on the LeadID or ContactID fields. Email tracking history, email opt-out, and preferences for that individual are tied to the subscriber key. If you use a lead conversion process to convert leads to contacts in Sales Cloud, when the ContactID is sent to Engagement, a new subscriber is added with a new subscriber key. Therefore, the tracking data, opt-out, and preferences aren’t automatically transferred for that individual.

## Send from Engagement

You can also send Engagement classic emails and Content Builder emails to Salesforce reports, campaigns, and data extensions directly in Email Studio.

After your Engagement and Sales or Service Cloud user accounts are integrated, reports, campaigns, and Salesforce data extensions are available recipient options. Use one of these methods to send:

- Complete a Guided Send for classic emails
- Complete a Send Flow for Content Builder emails
- Select Salesforce Send Emails under Interactions for both classic emails and Content Builder

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Not seeing this functionality? It’s available after users are connected to the CRM on their User Detail record. Salesforce.com Status is **Integrated**.

- **[Send a Single Email with Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_send_single_email.htm&release=264.0.0&type=5)**  
    Send a single Marketing Cloud Engagement email from within Sales or Service Cloud through Marketing Cloud Connect.
- **[Send Emails to Campaigns or Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_co_send_to_campaigns_or_reports.htm&release=264.0.0&type=5)**  
    Send a Marketing Cloud Engagement email from Sales or Service Cloud to a campaign or report through Marketing Cloud Connect. Reports must contain Contact ID, ContactID, Lead ID, or LeadID fields. Store reports in a custom Salesforce folder for sending and ensure that the user who executes the send can access the folder. Marketing Cloud Connect doesn’t support sending to joined reports or reports stored in standard Salesforce folders.
- **[Triggered Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_co_triggered_sends.htm&release=264.0.0&type=5)**  
    Use triggered email sends to create and send automated messages to Salesforce contacts, leads, or person accounts when object records are created or updated.
- **[Marketing Cloud Sends to Campaigns or Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_sends_to_campaigns_or_reports.htm&release=264.0.0&type=5)**  
    Use this Marketing Cloud Connect for Marketing Cloud Engagement feature to create a Salesforce Send Definition and send to Salesforce campaigns or reports in Engagement. Reports must contain Contact ID, ContactID, Lead ID, or LeadID fields. Store reports in a custom Salesforce folder for sending and ensure that the user who executes the send can access the folder. Marketing Cloud Connect doesn’t support sending to joined reports or reports stored in standard Salesforce folders.
- **[Dynamic Sender Profile](https://help.salesforce.com/s/articleView?id=mktg.mc_co_dynamic_sender_profile.htm&release=264.0.0&type=5)**  
    With Marketing Cloud Connect for Marketing Cloud Engagement, map Salesforce attributes with Engagement preference attributes. Send emails to reports or campaigns from multiple email addresses using sender profiles.
- **[Tokenized Sending Across Clouds](https://help.salesforce.com/s/articleView?id=mktg.mc_co_tokenized_sending.htm&release=264.0.0&type=5)**  
    Tokenized Sending lets you use data for your messages that is deemed too sensitive to store in Salesforce due to laws, regulations, or security policies. To protect sensitive information across clouds, use tokenized sending with Marketing Cloud Connect for Marketing Cloud Engagement.

#### See Also

- [Send an Email](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_email.htm&language=en_US)
- [Send Flow](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_flow.htm&language=en_US)
- [Interactions](https://help.salesforce.com/s/articleView?id=mktg.mc_es_interactions.htm&language=en_US)
- [Salesforce Data Extensions in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_salesforce_data_extensions.htm&release=264.0.0&type=5 "A data extension is a table that contains your data. With Marketing Cloud Connect for Marketing Cloud Engagement, push tracking data from Engagement back to your Sales or Service Cloud orgs using a Salesforce data extension (SFDE). Push any tracking data for emails sent to SFDE audiences using Salesforce Sends to the Salesforce Contact or Lead record in the connected org. An SFDE can use the same Engagement segmentation and filtering tools as a standard data extension. Data extensions created from sends to reports or campaigns have a hard-coded retention policy of 5 days.")