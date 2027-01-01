---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 540aa3ab071ed2d67d957566c456f68fb96d8d24d28265dd00fc5515c952bc42
title: Set Up the Salesforce Remote Site Setting for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_the_salesforce_remote_site_setting_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_salesforce_remote_site_setting_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a588b9f028a296701829d87aca5fbee65c2af9916043b23154d7afcc6c10bc5
description: "You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lighting.force.com."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up the Salesforce Remote Site Setting for CME Spring '22

You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lighting.force.com.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example

If your domain is `acme`, add these remote sites:

https://acme.my.salesforce.com

https://acme.visualforce.com

https://acme.lightning.force.com

1. From Setup, in the Quick Find box, enter **Remote**.
2. Click **Remote Site Settings**.
3. Click **New Remote Site**.
4. Define the fields as follows:
    
    **Remote Site Name** — A unique name for each of the remote sites
    
    **Remote Site URL** — domain.my.salesforce.com
5. Select the **Active** check box.
6. Click **Save**.
7. Repeat steps 2–6 for the Remote Site URL domain.visualforce.com.