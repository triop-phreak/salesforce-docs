---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 882acc89e068d9d16d230567df11fdafa401b37e320490368b94f93fb3652330
title: Register a Domain in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_register_a_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_register_a_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4e1072cf79c457dd2ac3d2af9ed581b30b3e5692a7225c7af75b46897c8b6ac
description: Register a non-authenticated domain and validate an entire domain’s ownership by using Domain Registration in your Marketing Cloud Engagement settings. All associated user email addresses that use the registered domain are verified without sending an email to that address.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Register a Domain in Marketing Cloud Engagement

Register a non-authenticated domain and validate an entire domain’s ownership by using Domain Registration in your Marketing Cloud Engagement settings. All associated user email addresses that use the registered domain are verified without sending an email to that address.

Determine who manages your DNS records to give them the token that you generate.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for From Address Management.
3. Select **Register Domain**.
4. Enter the domain to register. For example, example.com.
5. Click **Get Token.**
6. Provide the generated token to the agency or department that manages your DNS records. They place the token in a new text record in the DNS record for your domain.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If you don’t register the token, the domain status shows as Pending and you can’t delete it. This token automatically disappears when it expires, 90 days after you created it.
7. After the text record is in place, select **Register Domain** again.
8. Select the domain name and click **Verify**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Marketing Cloud Engagement scans for a DNS record that contains the matching token for the domain entered. When the scan completes, the domain is registered. If a match doesn’t occur, confirm that the token in the text record was entered correctly. After the text record has been entered in your DNS record, it can take up to 24 hours for the new record to populate.