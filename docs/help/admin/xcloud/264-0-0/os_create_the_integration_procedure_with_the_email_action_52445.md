---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e01764d83284f7b513371b5333cfd650de707bf9e2fb14940544df27be23e53
title: Create the Integration Procedure with the Email Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_with_the_email_action_52445.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_email_action_52445.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 944dfbd8fb877dd4e3aa7a097d53a041f44717dee61cb4f71114aeb8f00552c0
description: After you create the email template and select the recipient, you can create an Integration Procedure that sends an email to a Contact.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure with the Email Action

After you create the email template and select the recipient, you can create an Integration Procedure that sends an email to a Contact.

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Click **New**.
3. Enter a unique name, type, and subtype for your Integration Procedure.
4. Enter a description for your Integration Procedure.
5. Save your changes. The Integration Procedure canvas opens.
6. Add an Email Action component:
    - To open the Elements panel, click **+**, select **Email**, click ![Three dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/threedots_60.png), and select **Details**.
    - If you’re using the designer on a managed package, open the Available Components panel, and drag **Email Action** to the Structure panel.
7. Select **Use an email template**. If you’re using the designer on a managed package, select **Use Template**.
8. Copy and paste the Email Template ID into the Email Template field. A dropdown list appears with an item.
    
    An example item is **Simple\_Email\_Template\_1580943234381**.
9. Select the list item. The list item replaces the ID in the field.
10. In the Email Target Object Id field, type %contact%.
11. Select **Save As Activity**.