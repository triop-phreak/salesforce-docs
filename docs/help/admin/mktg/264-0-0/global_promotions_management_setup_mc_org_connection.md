---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e135a2f1c5003124d4e4d87c789b4e4a4bc2fbd07cfe9064cbd801f05f22159
title: Marketing Cloud Engagement Business Unit Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_org_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2550fda738e8da099753462089442e86e1d70af34a5911ef849923fe0d38c568
description: Marketing managers can design launch emails for pricing promotions. After a pricing promotion is activated, the promotion’s launch email is sent to the promotion’s eligible audience by using a journey in Marketing Cloud Engagement. To send promotion launch emails by using journeys, connect Global Promotions Management with Engagement business units. Complete the required setup tasks in your Engagement business units and Global Promotions Management to set up the connection.
products:
  - Marketing
release: "264"
---
# Marketing Cloud Engagement Business Unit Connection

Marketing managers can design launch emails for pricing promotions. After a pricing promotion is activated, the promotion’s launch email is sent to the promotion’s eligible audience by using a journey in Marketing Cloud Engagement. To send promotion launch emails by using journeys, connect Global Promotions Management with Engagement business units. Complete the required setup tasks in your Engagement business units and Global Promotions Management to set up the connection.

1. **[Add a Send Classification in Marketing Cloud Engagement Business Unit for Promotion Launch Emails](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_send_classification.htm&release=264.0.0&type=5)**  
    The journeys that are created in connected Marketing Cloud Engagement business units for active pricing promotions send the promotion launch email to the promotion’s eligible customers. To uniquely classify emails sent for promotions, create Global Promotions Management-specific send classifications in the business unit that you want to connect with Global Promotions Management.
2. **[Create a Package to Connect Marketing Cloud Engagement Business Unit to Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_connected_app.htm&release=264.0.0&type=5)**  
    Global Promotions Management and Marketing Cloud Engagement are two different instances. To connect an Engagement business unit with Global Promotions Management, create a package in the business unit that you want to connect. The package consists of the scope of the connection and the API integration details required to connect Global Promotions Management with the business unit.
3. **[Connect Global Promotions Management with Marketing Cloud Engagement Business Unit](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_setting.htm&release=264.0.0&type=5)**  
    After you create a send classification and a package in your Marketing Cloud Engagement business unit to connect Global Promotions Management with the business unit, use the send classification and package details to connect Global Promotions Management and the business unit in the Global Promotions Management org.
4. **[Assign Permission Set to Activate Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_permission.htm&release=264.0.0&type=5)**  
    A permission set named Marketing Cloud Authorization is created when you connect Global Promotions Management with a Marketing Cloud Engagement business unit. Users with this permission set can activate pricing promotions and launch the automated process to create journeys in the connected Engagement business unit for the activated promotion. Assign the authorization permission set to marketing managers or other users who activate promotions.