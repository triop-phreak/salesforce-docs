---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad54fc701abba4d6d1449ba08154951bf4e7c3262fe3cef3dfbf2db9e9073530
title: Track Quick Send Activities with Distributed Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_enable_quick_send_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_quick_send_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db39954b0c1a511378c07b2954e769b8f57eeaa25133a99617435177aab63bd8
description: You can enable tracking Distributed Marketing sends to monitor what Quick Send Distributed Marketing uses most. You have two options to view adoption records for leads and contacts. The option you choose depends on whether you’re using Experience Cloud or Communities and whether you need to display the adoption records. Tracking activities adds to your storage consumption limits. To stay within your limits, we recommend deleting objects that are no longer needed.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Track Quick Send Activities with Distributed Marketing

You can enable tracking Distributed Marketing sends to monitor what Quick Send Distributed Marketing uses most. You have two options to view adoption records for leads and contacts. The option you choose depends on whether you’re using Experience Cloud or Communities and whether you need to display the adoption records. Tracking activities adds to your storage consumption limits. To stay within your limits, we recommend deleting objects that are no longer needed.

If your organization does display Distributed Marketing records in Sales Cloud or Experience Cloud, follow these steps.

1. Go to a Contact or Lead record page.
2. If you display Distributed Marketing records in Sales Cloud or Experience Cloud, use these steps.
    1. At the top of the page, click the Setup cog, and select **Edit Object**.
    2. Select **Page Layouts**, and select the page that you want to modify.
    3. Click **Related Lists**, and drag DM Activity Log to the page.
    4. Select the fields that you want to display in the log.
        
        Because users aren’t creating these records manually, we recommend deselecting **New** and **Change Owner**.
    5. Click **Save**.
3. If your org doesn't need to display Distributed Marketing records in Experience Cloud, use these steps.
    1. At the top of the page, click the Setup cog, and select **Edit Page**.
    2. Drag a Dynamic Related List - Single component to the page.
    3. Set the related list to DM Activity Log, and configure the type as list.
        
        Up to 30 records can be displayed.
    4. Select up to 10 fields to display.
        
        Only the List Type in a main region can display more than four fields.
    5. To display fields from lookups directly in the list, add formula fields to the DM Activity Log and expose those fields. You can then select the fields when configuring the Dynamic Related List in the page editor.
    6. Click **Save**.