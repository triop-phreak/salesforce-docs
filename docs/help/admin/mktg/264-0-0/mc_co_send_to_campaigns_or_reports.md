---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0b9b04c26b66d2ba01ab1f542c563de1361d15d3382a4800ff9a84ad771e83f
title: Send Emails to Campaigns or Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_send_to_campaigns_or_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_send_to_campaigns_or_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95bc38a9a80ed41c9df877da0ee4d921fe343ae749bfd99a961dfea9e2e54a7c
description: Send a Marketing Cloud Engagement email from Sales or Service Cloud to a campaign or report through Marketing Cloud Connect. Reports must contain Contact ID, ContactID, Lead ID, or LeadID fields. Store reports in a custom Salesforce folder for sending and ensure that the user who executes the send can access the folder. Marketing Cloud Connect doesn’t support sending to joined reports or reports stored in standard Salesforce folders.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Send Emails to Campaigns or Reports

Send a Marketing Cloud Engagement email from Sales or Service Cloud to a campaign or report through Marketing Cloud Connect. Reports must contain Contact ID, ContactID, Lead ID, or LeadID fields. Store reports in a custom Salesforce folder for sending and ensure that the user who executes the send can access the folder. Marketing Cloud Connect doesn’t support sending to joined reports or reports stored in standard Salesforce folders.

When you send to a report or campaign, Marketing Cloud Connect creates a data extension for the send. The data extension is deleted after 5 days.

1. In Sales or Service Cloud, go to the Marketing Cloud tab.
2. If you’re not automatically redirected, click **Email Send**.
3. If you’re using an Enterprise 2.0 account, use the look-up tool to select a business unit from which the email send originates.
4. To select an Engagement email, click **Find**.
5. To see the email before sending, click **Preview Email**.
6. Edit the subject line if needed.
7. Add up to 10 reports or campaigns to **Recipients**.
8. If needed, add reports or campaigns to the Exclusions field to exclude recipients from the send.
9. To create an email linkage, select **Remember recipients and exclusions for this email**. This selection associates an email to this specific list of recipients and exclusions. On subsequent sends, selecting this email automatically populates the Recipients and Exclusions fields with the reports or campaigns chosen here.
10. Select a From email address or send classification.
    
    If a contact has the Email Opt Out flag set, they don’t receive Engagement emails unless it’s a transactional send classification. The transactional send classification requires Marketing Cloud Connect version 5.18 or later.
11. Choose the Reply-to email address, used for receiving replies to this email.
12. To prevent sending more than one email to the same email address in this send, select **Dedupe Subscribers**.
13. To prevent subscriber level tracking for this send, select **Disable Individual Tracking**.
14. Set the **Send Date and Time** for the email send process to start.
    
    Update or cancel a scheduled send as needed.
15. Certify that all recipients have opted in and provided permission to receive the email.
16. Send the email.