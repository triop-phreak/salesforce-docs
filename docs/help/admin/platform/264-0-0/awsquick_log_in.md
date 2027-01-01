---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6bb0dc1902a9a5c1c2e1364642d50f586c28e145ce50e2cee8ffa06b9baa1da
title: Log In to Salesforce in AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_log_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_log_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0be69a753d0e9b3bdfca45bdd52ea344117178ca8b787a07bbb66c3d14b277b7
description: Connect AWS Quick to your Salesforce account so you can work with your Salesforce data in AWS Quick.
products:
  - Platform
release: "264"
---
# Log In to Salesforce in AWS Quick (Beta)

Connect AWS Quick to your Salesforce account so you can work with your Salesforce data in AWS Quick.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, make sure your Salesforce admin has given you access, and that the Salesforce connector is shared with you in AWS Quick.

1. In AWS Quick, click **Customize**.
2. Click the **Plugins** tab.
3. Search for the **Salesforce for Sales** plugin, and click **Install**.
4. When prompted, select the **Salesforce (Beta)** connector. Then, click **Continue to install plugin**.
5. Once the plugin is installed, go to the **Connectors** tab. Locate the **Salesforce (Beta)** connector. Then click **Sign in**.
    
    When prompted, log in to Salesforce and allow access. If you're logged in to a different Salesforce org in the same browser, login can fail or connect to the wrong org. Log out of the other org first, or use a private browser window.
6. To test the connection, enter a prompt, such as What's my day look like?

To learn what you can ask, see [How Skills Work in Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_how_skills_work.htm&release=264.0.0&type=5 "Skills are built-in instructions that tell AWS Quick which Salesforce data to get and what to do with it. Ask in your own words, and AWS Quick picks the right skill.").