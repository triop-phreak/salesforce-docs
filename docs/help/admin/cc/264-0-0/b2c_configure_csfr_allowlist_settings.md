---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bea6e52055e6a0699d0b90f78c789dcb424130b9a632fe6deb91f4baa19a955
title: Create a Cross-Site Request Forgery (CSRF) Allowlist for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_csfr_allowlist_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2460ffd939885749070bf6ccbf639e2b08280ee1a36b0b164fb3f26e38fa59f1
description: To configure CSRF, allowlist user agents and pipeline and start nodes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Cross-Site Request Forgery (CSRF) Allowlist for B2C Commerce

To configure CSRF, allowlist user agents and pipeline and start nodes.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Security**.
3. Click the **CSRF Settings** tab.
4. Enter the names of a pipeline and start node in the **Add Pipeline/Start Node to Allowlist** field, and click **Add Pipeline/Start Node**.
    
    Repeat this step to allow more pipeline/start node pairs.
5. In the User Agent Allowlist section, select an instance type, enter the name of a user agent, and click **Add User Agent**.
    
    Repeat this step to allowlist more user agents.

#### See Also

- [CSRF Protection in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_csrf_protection_in_business_manager.htm&release=264.0.0&type=5 "A CSRF attack forces a victim to make a protected request to Business Manager. This request can severely disrupt your business. To protect pages from CSRF attacks, Business Manager injects tokens into requests and logs failed validations. Use the log entries to troubleshoot failed requests.")