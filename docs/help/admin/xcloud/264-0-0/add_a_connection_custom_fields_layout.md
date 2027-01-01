---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db2b0e11bc177462233d66b9722cc3128563f94009e3d899e9fa1bce0a31d189
title: Add Custom Fields to Your Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/add_a_connection_custom_fields_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_custom_fields_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e21914f201359f66bac94fff29589a85e51fd0c45d0c65a22b105e397a42086
description: If your flow uses custom fields, add them to your record page layout so that your users can see them. For example, if you created a custom Jira Status field that belongs on the Case page, use Lightning App Builder to add it to that page layout.
products:
  - Cross Cloud
release: "264"
---
# Add Custom Fields to Your Page Layout

If your flow uses custom fields, add them to your record page layout so that your users can see them. For example, if you created a custom Jira Status field that belongs on the Case page, use Lightning App Builder to add it to that page layout.

1. From the Suites Home page, select **Quick Settings** (gear icon) in the top-right corner.
2. Select **Open Advanced Setup**.
3. In the Quick Find box, search for and select **Lightning App Builder**.
4. From the list section, locate the record page to modify, such as Lead, Opportunity, and Case, and select **Edit**.
5. From the left-hand column, select the **Details** tab.
6. Locate your custom field and drag it to the center canvas.
    
    Place the field into the section and order where you want it to appear.
7. In the top-right corner, save your changes.
8. If it's your first time editing this page, select **Activation** and select **Assign as Org Default** so all your users can see it immediately.