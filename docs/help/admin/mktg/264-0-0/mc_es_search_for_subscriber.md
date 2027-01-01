---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2106d78b1fa59567405b240f95f14ba902e94d401c3dca81976a44157c419ac
title: Search for a Subscriber
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_search_for_subscriber.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_search_for_subscriber.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c22370facee771d89ad316691d39b796a2afc227e6498c5d3a8a8b19afc9f500
description: Search for a subscriber using enhanced subscriber features in Email Studio for Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Search for a Subscriber

Search for a subscriber using enhanced subscriber features in Email Studio for Marketing Cloud Engagement.

1. Hover over **Subscribers**.
2. Click **All Subscribers** and **Search**.
3. To choose from the supported search fields, click **Search where**.
4. In the Is equal to field, enter the subscriber's data for the selected search field.
    
    - Email Address: Enter the subscriber's full email address that matches the email address in the subscriber's record. This field is not case sensitive.
    - Domain: Enter only the domain portion of the subscriber's email address. For example, yahoo.com.
    - HTML Email preference: Choose **Yes** or **No** from the Is equal to field.
    - Subscriber Status: Choose a subscriber status from the Is equal to field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
        
        Note Returned is the same as Bounced, and Undeliverable is the same as Held.
5. Click **Find Now**.
6. Select the subscriber in the search results and choose one of the options.
    
    - **View Properties**: Open the Subscriber Properties modal for this subscriber.
    - **Export**: Open the Export to a File wizard to exports this subscriber's data to a file.
    - **Delete Subscriber**: Deletes the subscriber.
    - **Copy**: Open the Copy Subscriber modal to add the subscriber to another list.
7. Exit the Search Subscribers modal.

#### See Also

- [Export a List](https://help.salesforce.com/s/articleView?id=mktg.mc_es_export_list.htm&release=264.0.0&type=5 "Export a subscriber list from Email Studio.")