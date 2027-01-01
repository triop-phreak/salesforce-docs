---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9853fd54cced41684ba1951c27c84f60f4353e409a3d96f952b5fd54a88e57a
title: Localize a Content Block in Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_localize.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_localize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72a32a828d42cfb3810af36520b02c3ab0713990512bd0bdb6b15036209adc52
description: Create locale-specific versions of a content block so that localized content appears on your B2C Commerce storefront for each target locale.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Localize a Content Block in Page Designer

Create locale-specific versions of a content block so that localized content appears on your B2C Commerce storefront for each target locale.

To localize content blocks, your role includes the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

Content blocks support localization through locale settings. You start with a base-language version and then add localized versions for each target locale.

1. Open the page containing the content block in Page Designer.
2. Select the locale from the locale selector.
3. Select the content block you want to localize.
4. In the component settings, click the dropdown menu next to the content block name.
5. Select **Localize**.
6. On the **Properties** tab, edit the content block attributes for the selected locale.
    
    Update only the content that requires translation or locale-specific changes. The content block retains the styling and layout attributes from the original.
7. Click **Apply**.

The content block now has a locale-specific version. Changes to this version affect only storefront pages using the selected locale.