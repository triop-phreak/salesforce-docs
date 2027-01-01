---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b455928082dd59eeee0470a6db1ef438f426aba19506aaf32482c2f669e02fa
title: Associate Users with Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_manage_bu_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_manage_bu_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b918d91e36be670fdb1253bdcb45f244d87f733a866aea0df54edae3c4b082c
description: In Enterprise 2.0 accounts, an admin can add users to Marketing Cloud Engagement business units. Users who have access to multiple business units can switch between business units manually after they log in.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Associate Users with Business Units

In Enterprise 2.0 accounts, an admin can add users to Marketing Cloud Engagement business units. Users who have access to multiple business units can switch between business units manually after they log in.

1. From Setup, in the Quick Find box, enter users, and then select **Users**.
2. Select a user, and click **Manage Business Units**.
3. Under Default Business Unit, select a default business unit for the user. For standard users, the business unit that you select is the one that the user sees when they log in. For API users, the business unit that you select is the one that their API requests operate in. If the user has access to other business units, they can interact with the business units by specifying the `Options.Client.Id` property in SOAP API requests.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note
    
    If you select the enterprise business unit for an API user, they can use SOAP API to access all of the child business units in the enterprise. To limit business unit access for SOAP API users, select a child business unit as the default.
4. To give the user access to additional business units, select them under Associated Business Units.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note
    
    If you select additional business units, the user’s default business unit is selected and can’t be removed from the Associated Business Units section.
5. Save your changes.