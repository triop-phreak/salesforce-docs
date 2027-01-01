---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d8de72cca562071598b9353b4b615acd478943b5f67458b995711822ca897ba
title: Enable Cart Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enablecartsharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enablecartsharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0541b9e19a0eb817e5811362f6d0d2c9861717e24295fd5ca40eec59fadec0ab
description: Enable buyers to share carts in your B2B Commerce store from the store settings. Turn on this setting to ensure that buyers can share carts with other collaborators. You can also view shared cart history and track collaborator actions using the Shared Cart Activity component.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Cart Sharing

Enable buyers to share carts in your B2B Commerce store from the store settings. Turn on this setting to ensure that buyers can share carts with other collaborators. You can also view shared cart history and track collaborator actions using the Shared Cart Activity component.

Any changes to cart permissions apply only to new carts. Existing shared carts retain the permissions that were set at the time of sharing the cart.

Before you begin, enable advanced carts for B2B buyers. See [Enable Advanced Carts for B2B Buyers](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_enablemulticart.htm&release=264.0.0&type=5 "Configure your store to allow buyers to organize their purchases into independent project-based carts. To enable this feature, contact your Account Executive. After the advanced cart feature is enabled in your store, use Experience Builder to add advanced cart management components to your store.").

1. In the navigation sidebar, select a store from the Store dropdown.
2. Go to **Settings** | **Store**, and click **Cart**.
3. To enable cart sharing, turn on **Share Cart**.
4. Under Share Permission Options, select a permission level.
    
    Select whether collaborators can view, edit, or checkout carts. See [Cart Sharing in B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_sharecartsetup.htm&language=en_US).
5. Save your changes.
6. To show buyers a cart's sharing history, follow these steps.
    1. In the navigation sidebar, select a store from the Store dropdown.
    2. Click **Experience Builder**.
    3. From the Pages list, open the Cart page.
    4. Drag the Shared Cart Activity component to below the Checkout Button component and the Request Quote component.
        
        The component appears as a View Share History field on the cart page.
    5. Drag the Shared Cart Activity component to the empty-cart view next to Continue Shopping, and select the visibility rules for the component.
    6. Preview the site and publish your store.