---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9db207d4daa73a92ed1ee95ce9a4bf53a770688c5b47becce48f79e823b828b1
title: Mapping Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ce3e8315c662d02f6950eb042d27dc4857d771180f6db4e86645cc4de51eb72
description: There are some handy actions you can apply when mapping. Some appear in the toolbar, while others can be found in the More Actions dropdown list.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Mapping Actions

There are some handy actions you can apply when mapping. Some appear in the toolbar, while others can be found in the **More Actions** dropdown list.

![mapping actions from pulldown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapping_actions.png)

- **Unmap all fields** — Unmap all your mapped fields.
- **Rename all model fields** — Change the display name of all the data model fields to their external names.
- **Download mapping summary** — Download a summary of all the mapped fields to an Excel file.
- **Preview** — Preview how your mapped data looks after it’s done.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - Preview isn’t available for API data streams.
    - The preview shows the top 100 rows of data.
    - Any changes made to the mapping are automatically applied to the preview after the system validates that the mapping is correct. If any actions are made to the preview table (sort, filter, group, and so on), the data in the table isn’t refreshed,
- **Validate** — Check if all of your mapped fields are working as expected. Here you can see if there are any errors or irregularities with the way your mapping is set up.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note The system automatically validates your mapping after you save mapping changes.