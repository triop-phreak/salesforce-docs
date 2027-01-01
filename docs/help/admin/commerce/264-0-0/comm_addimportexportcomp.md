---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3091b2b4b67c16e5620342cefc56d9239aa5db771295d07ea0c82033cd5eb236
title: Add Cart Import and Export Components to Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_addimportexportcomp.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_addimportexportcomp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6efe98c79698bbb4901b303d1e0343874d6aba847a56cc509fd42ee908bc076
description: Cart import and export use the Cart Detail component. If you created your B2B store before Winter '27, and aren’t using advanced cart management, then add the Cart Detail component to the Cart page in your B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Cart Import and Export Components to Your B2B Store

Cart import and export use the Cart Detail component. If you created your B2B store before Winter '27, and aren’t using advanced cart management, then add the Cart Detail component to the Cart page in your B2B store.

1. In the navigation sidebar, select a store from the Store dropdown.
2. Click **Experience Builder**.
3. Add the Cart Details component to the Cart page header.
    1. From the Pages list, open the Cart page.
    2. If your cart page already has a Cart component in the header, then remove the component from the page.
    3. Add the Cart Detail component to the Cart page header.
4. Add the Cart Export Jobs List page to the My Profile navigation menu.
    1. From the Pages list, open the My Profile page.
    2. Select the Navigation List Menu component.
    3. In the component settings, click **Edit Default My Account Menu**.
    4. Click **Add Menu Items**.
    5. Select **Site Page** as the Type, and **Cart Export Job List** as the Page.
    6. Enter a name for the navigation menu item, and save your updated menu.
5. Preview the site as a buyer to ensure that your store correctly displays the saved carts.
6. Publish your store.