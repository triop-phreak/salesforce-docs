---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bbfb5fd5ae9132e23832c87c25c9d108047a5ca3f58b29e9836b2721279a9de
title: Grant Permission to the Analytics Integration User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_grant_permission_integration_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_grant_permission_integration_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1ac9f063ae01126e192861199586ea682c6ec2034a07888ada1f8617259afd
description: If you use Analytics for Insurance, assign the FSC Analytics Integration permission set to the Analytics Integration User.
products:
  - Financial Services
release: "264"
---
# Grant Permission to the Analytics Integration User

If you use Analytics for Insurance, assign the FSC Analytics Integration permission set to the Analytics Integration User.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the Analytics Integration User.
3. Go to Permission Set Assignments and then click **Edit Assignments**.
4. Select the **FSC Analytics Integration** permission set.
5. Click **Add**.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When using the standard Financial Account and related objects, manually enable access to all fields. Some fields remain restricted due to field-level security, even after you assign the FSC Analytics Integration permission set.