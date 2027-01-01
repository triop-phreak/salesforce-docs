---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa5b0b289d15b488162bb48cf892b591bb71e5c82780cff06d643c9be87042f0
title: Assign AI Relationship Research Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 276230bcb6f21a971a99765d283b08eb7f1d3dc51df67b6b8df60701336dc255
description: Assign the correct permission set to each user based on whether they set up AI Relationship Research or use it on record pages.
products:
  - Cross Cloud
release: "264"
---
# Assign AI Relationship Research Permissions

Assign the correct permission set to each user based on whether they set up AI Relationship Research or use it on record pages.

 
| Permission | Required for |
| --- | --- |
| Manage Users | Assign permission sets |

AI Relationship Research uses two permission roles:

  
| Role | What it allows | Assign to |
| --- | --- | --- |
| AI Relationship Research Admin | Allows admins to enable AI Relationship Research and define configurations for specific use cases. | Salesforce admins responsible for setup and configuration |
| AI Relationship Research User | Allows users to view the AI Relationship Research insights generated for use cases based on their org's configurations. | Sales reps, account executives, and other end users |

1. From Setup, in the Quick Find box, enter Permission Sets, then select **Permission Sets**.
2. Click the permission set you want to assign: **AI Relationship Research Admin** or **AI Relationship Research User**.
3. Select **Manage Assignments**.
4. Select **Add Assignments**.
5. Select the users to assign, then select **Assign**.