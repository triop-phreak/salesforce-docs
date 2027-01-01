---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fc7be04e9e53047b5dd44e52342b252114d99204aabde18fbb9f0e9e915f095
title: Import Email From Addresses from a Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_import_from_addresses_from_a_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_from_addresses_from_a_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3eb2b0e0711f9271baaef32aaa7f072ffccd4e0a754fcb54225e68eeaa663f
description: To verify email addresses in a data extension, import the data extension in From Address Management in Marketing Cloud Engagement Setup. This process is ideal for accounts that use AMPscript to create dynamic from addresses in email sends.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Import Email From Addresses from a Data Extension

To verify email addresses in a data extension, import the data extension in From Address Management in Marketing Cloud Engagement Setup. This process is ideal for accounts that use AMPscript to create dynamic from addresses in email sends.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for From Address Management.
3. Click **Import**.
4. Click **Select** next to the From Existing Data Extension option.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Imported email addresses are inserted as Add Only. Duplicate addresses are removed. Rows with bad data are skipped.
5. Select the data extension that contains the data to import.
6. Select the field that contains the email addresses to import.
    
    Text and email address field type columns display.
7. Click **Done**.
8. Enter a complete email address. This address is sent an email once the import completes.
9. Click **Done**.
10. Click **Close**.

Addresses imported have a status of Not Verified. Once the import completes, filter by the Not Verified status. Select all the addresses in Not Verified status, and then select **Send Verification Email**. We recommend sending fewer than 20,000 verification emails at once. Once a verification email is sent, the status of the email addresses changes to Pending. The status changes to Verify when the recipient clicks the email link.

SAP and Private Domain addresses are verified on import.