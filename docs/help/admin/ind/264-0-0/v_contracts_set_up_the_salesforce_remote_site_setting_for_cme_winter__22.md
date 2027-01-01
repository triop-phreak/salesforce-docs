---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4d0dc2db6da6e4ac8e56db721d49c5fecdcd6f99e19666f6f9e7284af34adee
title: Set Up the Salesforce Remote Site Setting for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_the_salesforce_remote_site_setting_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_salesforce_remote_site_setting_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 937e0e8d92d51d3b32e8e11a1b78b5c69db8b3a80151655107d5949fdae46317
description: "You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lightning.force.com."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up the Salesforce Remote Site Setting for CME Winter '22

You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lightning.force.com.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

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