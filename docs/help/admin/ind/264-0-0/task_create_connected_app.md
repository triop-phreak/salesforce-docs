---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf9b288f3076fc01eef0e506218bd3f2d3556c299cbdcb85d6b3f21e0277201
title: Create a Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_create_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_create_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c98277f48601eef241ecd717cc4e43c9885d3989b62453330f744b649e078df
description: Create a connected app to request access to Salesforce Files data for Einstein Relationship Insights.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Connected App

Create a connected app to request access to Salesforce Files data for Einstein Relationship Insights.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
2. Click **New Connected App**, and then enter these values.
    
    | Field | Value |
    | --- | --- |
    | Connected App Name | Name for the connected app. For example, ERI Salesforce Files. |
    | API Name | Keep the default API name, ERI\_Salesforce\_Files. |
    | Contact Email | Email address to set up the integration. For example, your email address or a group email address. |
    | Description | Description for the connected app: Manage authentication to integrate Salesforce Files with Einstein Relationship Insights. |
3. Under API (Enable OAuth Settings), select **Enable OAuth Settings**.
4. In the Call Back URL field, enter https://force.com.
5. Select **Use digital signatures**, and then upload the server certificate.
    
    For more information, see [Create a Private Key and Self-Signed Digital Certificate](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_key_and_cert.htm?_ga=2.43114208.439795187.1656333652-1742453021.1655933163).
6. Under Selected OAuth Scopes, move **Manage user data via APIs (api)** and **Perform requests at any time (refresh\_token, offline\_access)** to the Selected OAuth Scopes list.
7. Save the connected app.
8. From Setup, in the Quick Find box, enter App, and then select **App Manager**.
9. Next to the connected app that you created, click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_dropdown_icon.png), and then select **Manage**.
10. Click **Edit Policies**.
11. Under OAuth Policies, for Permitted Users, select **Admin approved users are Pre-authorized**.
12. Save your changes.