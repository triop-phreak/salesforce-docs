---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d99270d1e49588726690dc558b7799c86b63b4f91c63cd909255bed78c1dd8
title: Assign Insurance Permission Sets for Insurance Service Excellence Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_assign_insurance_permission_sets_for_insurance_service_excellence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_assign_insurance_permission_sets_for_insurance_service_excellence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b1f8d42a64e587243f0ddd97dd82830da06b785a40de234521127d8df3728ad
description: Assign permission sets to admins and users based on their required level of access to the Service Excellence for Insurance features.
products:
  - Insurance
release: "264"
---
# Assign Insurance Permission Sets for Insurance Service Excellence Components

Assign permission sets to admins and users based on their required level of access to the Service Excellence for Insurance features.

   
| Component | FSC Insurance Permission Set | Industry Service Excellence Permission Set | OmniStudio Runtime Permission Set |
| --- | --- | --- | --- |
| Insurance Agent Console | Yes | No | No |
| Action Launcher | No | Yes | No |
| Alerts | No | Yes | No |
| Profile Card | Yes | Yes | Yes |
| Sentiment Indicator | Yes | Yes | Yes |
| Policy 360 | Yes | Yes | Yes |
| Timeline | No | Yes | No |
| Identity Verification | No | Yes | No |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note System Admin users can access Insurance Agent Console without assigning any permission sets. For all other users, ensure that appropriate permission sets are assigned.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user and in the Permission Set Assignments section, click **Edit Assignments**.
3. Select the required permission sets from the Available Permission Sets list, and move them to the Enabled Permission Sets list.
4. Save your changes.