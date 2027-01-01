---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2160d798127bb8c7350920b83656340f03a578b07c5f37a24e3c0c443ca1d25e
title: Customize Incidents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_config_cust_incidents_contact_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_config_cust_incidents_contact_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3f91763ea9068119364ef667521d91fbaef80733c78067f69162277f568b9c3
description: Create custom fields to display on the Incident component on a Contact record.
products:
  - Nonprofit
release: "264"
---
# Customize Incidents

Create custom fields to display on the Incident component on a Contact record.

1. In Setup, [create your custom field](https://help.salesforce.com/articleview?id=adding_fields.htm) on the Case object.
    
    1. Make sure the field is **Visible** to the appropriate Profiles.
    2. Make the field available on the Incident Layout.
2. Add the custom field to the Incident page layout.
    
    1. Click **Case Page Layouts**.
    2. Click **Incident Layout**.
    3. Find the custom field you added.
    4. Drag your custom field onto the page layout.
    5. Click **Save**.
3. Add your field to the Incident Detail field set.
    
    1. Click **Field Sets**.
    2. Click **Incident Detail**.
    3. Drag your field into the field set.
    4. Click **Save**.