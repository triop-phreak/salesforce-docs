---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48bb55401aa60c403e95031e7b0f99d42490eea01f03b889570beed21c487f84
title: Update Marketing Cloud Engagement API User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_update_marketing_cloud_api_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_update_marketing_cloud_api_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db1b56dd847acbaa47f505f4540d85e7e30ecbdaaa0e692e003b575080175daf
description: Change the Marketing Cloud Engagement API User for the Marketing Cloud Connect for Marketing Cloud Engagement integration.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Update Marketing Cloud Engagement API User

Change the Marketing Cloud Engagement API User for the Marketing Cloud Connect for Marketing Cloud Engagement integration.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_warning.png)

Warning When you update Marketing Cloud Engagement API user credentials, email send processing stops and can result in failed triggered or scheduled sends. Before updating the API user, pause all email sends and deactivate triggered sends.

1. Log out of all active Engagement sessions in your browser.
2. In Sales or Service Cloud, go to the Marketing Cloud tab.
3. Click **Configure Marketing Cloud Connector**.
    
    If your integration token expired, click **Connect to Marketing Cloud** and enter the API user credentials to log in to Engagement and refresh the token.
4. Click **Change API User**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)
    
    Important If you’re logged in to an active Engagement session in another tab, the system connects to that user. Log out of that session if it isn’t the Marketing Cloud Engagement API user.
5. Enter the updated Marketing Cloud Engagement API user credentials.
6. Click **Update API User**.

All Marketing Cloud Connect users are asked to reauthenticate the next time they log in to Marketing Cloud Connect.