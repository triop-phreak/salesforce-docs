---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 559816a88007b6ac835a1eabf20027f1bf348721887edc0527a5b71be84613d7
title: Import from Figma (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_from_figma.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_from_figma.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e95f17422dac25448ad7da87e1d42f94df1027ba2d496eff951e970734cf991e
description: Merchant Agent matches a Figma frame to a component your storefront already has. Use that component on a page or as a content block. Business Manager fills the component's properties from the frame. It does not build a new component from the frame's layout.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import from Figma (Beta)

Merchant Agent matches a Figma frame to a component your storefront already has. Use that component on a page or as a content block. Business Manager fills the component's properties from the frame. It does not build a new component from the frame's layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Import from Figma is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Set up the [Merchant Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&release=264.0.0&type=5 "To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization.") before you import. **Enable Business Manager Merchant Agentforce Integration** is off by default. Contact Salesforce Support to turn it on. The **Figma Integration** switch is on by default. Contact Salesforce Support to turn it off.

In the Figma file, allow viewers to copy, save, and export. See [Restrict copying and sharing on files](https://help.figma.com/hc/en-us/articles/360040045574-Restrict-copying-and-sharing-on-files).

## Add a Figma Access Token

Save a Figma plan access token so you can import frames into Page Designer and content blocks.

1. In Figma, create a plan access token and select the **file\_content:read** scope.
    
    An organization administrator creates the token. Click **Generate REST API token**. Enter a name and a description, set an expiration, and click **Next**. Select **file\_content:read**, and click **Next**. Choose the resources the token can access, and click **Create**. Copy the token. Figma shows it only once. See [Plan access tokens](https://developers.figma.com/docs/rest-api/plan-access-tokens/).
2. In Business Manager, select **Administration** | **Global Preferences** | **Authentication**.
3. On the Figma row, click **Add Token...**.
4. In **Figma Access Token**, paste the token, and click **Add Token**.

Business Manager confirms that Figma is connected and that the Figma access token was saved. Page Designer and Content Blocks use this token.

## Add a Component from Figma in Page Designer

Add a component to a Page Designer page from a Figma frame. Merchant Agent recommends a component, and Business Manager fills its properties.

1. In Figma, right-click one frame and select **Copy as** | **Copy link to selection**.
2. In Page Designer, open the page. In the region where you want the component, click **+**.
3. In the Insert window, select **Import from Figma**.
4. Paste the link in **Figma URL**, and click **Analyze**.
5. Select a recommended component.
    
    The best match is already selected. Select another match to use a different component.
6. Click **Apply**.

The component is on the page, and its properties include values from the frame. To reuse it as a content block, see [Create a Content Block](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_save_as.htm&release=264.0.0&type=5 "Create a content block by saving a component in B2C Commerce Page Designer. The content block retains the component's content, attribute values, and targeting rules.").

#### See Also

- [Create a Content Block from Figma in the Content Block Editor (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_create_content_block_from_figma.htm&release=264.0.0&type=5 "Create a content block by importing a Figma frame. When you specify a frame, Merchant Agent recommends one or more components that match it.")