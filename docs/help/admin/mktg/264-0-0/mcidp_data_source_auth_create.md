---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86fe5466c40ddfe3f3ea75434ce069e4df9e438bcd37e4ccffe0b5ae703bbd6f
title: Create a Data Source Authentication in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_source_auth_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_source_auth_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93f3a3552b4792baf4c75e7ad9bddf309327a810bb62e0fc3498e1bb07c21d43
description: Create a data source authentication manually via the Import tab so you can easily connect to different API connectors. During this process you can decide who has access to this authentication and who can create data streams with it.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Data Source Authentication in MDP

Create a data source authentication manually via the Import tab so you can easily connect to different API connectors. During this process you can decide who has access to this authentication and who can create data streams with it.

1. On the **Import** tab, click **Data Source Authentication**.
2. Click **Add New**.
3. From the **Add Authentication** dropdown, select the name of the API connector you’re authenticating.
4. Click **Create**.
5. Enter the required details and then save your details.
6. Select who can view and use your credentials:
    
    - **Public** -Everyone can see and use these credentials.
    - **Shared** - Only specific users can access these credentials.
    - **Private** - Only the creator of this data source authentication can create and modify data streams with these credentials.
7. If you selected **Shared**, mark the email addresses of users who can access and share these credentials.
8. Select the level at which you want to share the API credentials, either account or workspace level.
9. Save your work.