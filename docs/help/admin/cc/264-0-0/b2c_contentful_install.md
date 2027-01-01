---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 839e195f365c5f92865ffe108c1b08dfe528d17e4ae88c697a0bc0dca02915c7
title: Install and Configure the Contentful Integration Commerce App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_contentful_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db22e1655fd20ab511eb7e05b881969a64f48ab532fcabb4ac9eb7cbe498c4fd
description: Install the Contentful Integration Commerce app and use Guided Setup in Business Manager to connect to Contentful and configure the connection.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Install and Configure the Contentful Integration Commerce App

Install the Contentful Integration Commerce app and use Guided Setup in Business Manager to connect to Contentful and configure the connection.

1. Install the Contentful Integration Commerce app. See [Install a Commerce App for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_install_commerce_app.htm&release=264.0.0&type=5 "Install and configure a Commerce app in Business Manager to add domain functionality to your Storefront Next site.").
    
    When you install the Contentful Integration Commerce app, Salesforce creates a pull request in your repository with additional code, or overlay. The overlay provides example pages for the Homepage and About Us page. It also provides scripts that developers use to create the matching content model in Contentful. Developers configure and test the code before they merge the pull request.
    
    The installation walks you through a series of tasks.
    
    - Incorporate Contentful into the storefront: This task links to the [commerce-app-contentful](https://github.com/SalesforceCommerceCloud/commerce-app-contentful) open source repository in GitHub, which contains detailed guidance and setup instructions.
    - Configure Content Live Preview (optional)
    - Verify Contentful in Page Designer (optional)
2. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Contentful** | **Configuration**.
3. In the **Guided Setup** section, connect to Contentful.
    
    1. Enter your personal access token for Contentful.
        
        To create an access token, see [Personal Access Tokens](https://www.contentful.com/help/token-management/personal-access-tokens/) in the Contentful Help Center.
    2. Select a data residency region.
    3. Click **Connect to Contentful**.
    
    ![Guided setup of Contentful in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_contentful_guided_setup.png)
    
    After you connect to Contentful, the page retrieves the available Contentful spaces, the configured API keys, and the environments.
4. In the **Connected Environment** section, select a Contentful space, API key, and the environment that you want to connect to the storefront site.
    
    The storefront uses the API key to access the Contentful API and render Contentful content. The Delivery API renders published content. The Preview API renders unpublished content, and Page Designer and Live Preview use it. After Guided Setup completes, a summary shows the status of the Contentful API connections. The **Connected Environment** section also shows the configuration values of the environment and APIs that you chose.
    
    ![Configuration values of the Contentful environment and APIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_contentful_connected_environment.png)
5. After you complete Contentful setup, check the status of the connection by going to **Contentful** | **Status**.
    
    ![Status of the Contentful connected environment and APIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_contentful_status.png)