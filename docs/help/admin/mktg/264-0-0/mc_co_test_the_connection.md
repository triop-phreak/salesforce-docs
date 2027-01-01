---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fedec07e77034436bad4f3e2f5440e4a7ecc66e194df50f238e18e8d7db9d9b
title: Test the Connection in Marketing Cloud Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_test_the_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_test_the_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 388345e26275b7193064b21535cb38a79eeaac049d69b5bbb612253a28861a99
description: Make sure that Marketing Cloud Connect for Marketing Cloud Engagement is set up correctly for sending.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Test the Connection in Marketing Cloud Connect

Make sure that Marketing Cloud Connect for Marketing Cloud Engagement is set up correctly for sending.

[Map field attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_co_map_attribute_fields.htm&release=264.0.0&type=5 "To personalize communications, map Sales Cloud Contact, Lead, and Account objects in Marketing Cloud Engagement to share attributes across the clouds and enable personalization for Marketing Cloud Connect communications. Multi-org doesn’t support Web Collect or custom field and attribute mapping.") in Engagement and ensure that you configured Marketing Cloud Connect settings before completing this test.

1. To create an email for this test, go to Email Studio in Marketing Cloud.
2. Click **Content** and create an email. For example:
    
    `Sent to: %%emailaddr%% <br> JobID: %%jobid%% <br> <table cellpadding="2" cellspacing="0" width="600" ID="Table5" Border=0><tr><td><font face="verdana" size="1" color="#444444">This email was sent by: <b>%%Member_Busname%%</b><br>%%Member_Addr%% %%Member_City%%, %%Member_State%%, %%Member_PostalCode%%, %%Member_Country%%<br><br></font></td></tr></table> %%jobid%%<br><br> <a href="https://help.salesforce.com/s/%%unsub_center_url%%" alias="Unsubscribe">Unsubscribe</a> <custom name="opencounter" type="tracking">`
3. Select **Text Only**.
4. Name the email and click **Next**.
5. Enter a subject line, for example, Integration Test.
6. To test field mapping and personalization, enter the profile attributes that you mapped and System Attributes.
7. Select these System Snippets: **Physical Mailing Address (Required)**, **Profile Center (Required)**, and **Forward to a Friend**.
8. Save the email.
9. To create a lead and report for this test, navigate to the **Leads** object in Sales Cloud.
10. Create a lead with your name, email address, and ZIP code.
11. Navigate to the **Reports** object.
12. Create a report that displays only your lead record. Include Contact or Lead ID in the report. For example, create a Lead Report where Last Name = your last name and ZIP code = your ZIP code.
13. Save the report to the Marketing Cloud Admin report folder.
14. If your account is configured for non-scope by user, filter the report to show all leads.
15. To test the connection by sending an email, navigate to the **Marketing Cloud** object.
16. To select the email you created for this test, click **Find**.
17. Select **Report** for Recipients and search for the report you created for this test.
18. Select your email address for the From email address list.
19. Certify that all of these people have opted in.
20. Send the email.
21. To verify the test in the Sales Cloud, navigate to the **Email Sends** object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note The test send can take up to 60 minutes to complete.
22. Click the Email Send Number in the Recently Viewed list that corresponds with the test send.
23. To confirm that send was completed, check the status of the email.
24. Check the test email that you received to ensure the personalization populated correctly.

Previous Topic: [Configure Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_co_configure_settings.htm&release=264.0.0&type=5 "Configure Marketing Cloud Connect for Marketing Cloud Engagement settings after installation and setup.")

![Test Connection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/connect---5-test.png)