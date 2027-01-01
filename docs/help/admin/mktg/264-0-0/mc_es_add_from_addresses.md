---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84beca8072507ee38c05976974b3a7e3fd0d73fba210309133be52679515e88f
title: Import Email From Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_add_from_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_add_from_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1d8a23d3bb549f98e26cb64e1583f04ab1b1c856bed79421b2528249ad12ac7
description: Enter up to 20 email addresses in From Address Management of Marketing Cloud Engagement Setup for verification.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Import Email From Addresses

Enter up to 20 email addresses in From Address Management of Marketing Cloud Engagement Setup for verification.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for From Address Management.
3. Click **Import**.
4. Select **Enter up to 20 Email Addresses**.
5. Enter or paste up to 20 email addresses separated with a comma, semicolon, or other acceptable delimiters.
6. Click **Select** next to the From Existing Data Extension option.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Imported email addresses are inserted as Add Only, duplicate addresses are removed, and rows with bad data are skipped.
7. Enter a complete email address. This address is sent an email after the import completes.
8. Click **Done**.
9. Click **Close**.

Addresses imported have a status of Not Verified. After the import completes, filter by the Not Verified status. Select all the addresses in Not Verified status, and then select **Send Verification Email**. We recommend sending fewer than 20,000 verification emails at once. After a verification email is sent, the status of the email addresses changes to Pending. The status changes to Verify when the recipient clicks the email link.

SAP and Private Domain addresses are verified on import.