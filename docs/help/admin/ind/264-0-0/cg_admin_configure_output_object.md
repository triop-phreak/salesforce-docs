---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07c0d33aedbdda92f9b08636bc76a9e3dc4216b4c042a64b68ac6214d6297798
title: Configure a Custom Event Object for Visits (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_configure_output_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_configure_output_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99da4bc958b947f3b111ef2afe022ae774f6339f9bc49983138b0beac33d3d2e
description: By default, maps are pre-configured only with events and a new calendar object must be added for visits.
products:
  - Consumer Goods
release: "264"
---
# Configure a Custom Event Object for Visits (Enhanced Model)

By default, maps are pre-configured only with events and a new calendar object must be added for visits.

1. From Setup, in the Quick Find box, enter \`Installed Packages and select it.
2. Go to **Salesforce Maps**.
3. Click **Configure**, and then select **Routes & Schedule**.
4. Click **Add Custom Event**.
5. Select **Visit** as the Salesforce object, and then click **Confirm**.
6. On the Visit tab, click **Event**, and disable it.
    
    You must disable the Event object because an event is created when a visit is scheduled, so if you keep both enabled, Core Maps Schedules considers these as overlapping entries.