---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0260bd867d197d9334d9c0337923aa130bbc95f5207cc68dac45a1dc11e9fe6c
title: Configure an SMTP Server for Business Manager Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_business_manager_email_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_business_manager_email_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cfd522bcc2b0c49e3c24fa096fb731482e87c499601e461c83236626829d253
description: To define your own SMTP server for B2C Commerce customer and platform email delivery, configure email settings. You can use the server for customer and platform email or customer email only. When you set the configurator for customer email only, the platform notification email uses the default SMTP server.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure an SMTP Server for Business Manager Email

To define your own SMTP server for B2C Commerce customer and platform email delivery, configure email settings. You can use the server for customer and platform email or customer email only. When you set the configurator for customer email only, the platform notification email uses the default SMTP server.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Operations** | **Email Settings**.
3. Select **Use this custom email configuration**.
4. In **User**, enter the username.
5. In **Password**, enter the password.
6. In **Host Name**, enter the host name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Make sure that the SMTP server supports STARTTLS.
7. Use the default port 587.
8. In **Default FROM Address**, enter the From address.
9. (Optional) To use the defined server for your customer and platform emails, select **Use for all email**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note When **Use for all email** isn’t selected, only outgoing customer email uses the configured server, such as email that you generate to send to your shoppers. All platform email continues to use the default SMTP server that Salesforce provides.

#### See Also

- [Business Manager Email Configurator](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_email_configurator.htm&release=264.0.0&type=5 "Use the optional email settings to define your own Simple Mail Transfer Protocol (SMTP) server for B2C Commerce customer and platform email delivery.")