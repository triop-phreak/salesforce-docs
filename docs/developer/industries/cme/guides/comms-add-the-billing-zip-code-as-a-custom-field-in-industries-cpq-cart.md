---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 604c9c31574e9b7af5cfc6021f9fc0158d9976e26616958367e919e472dc034d
title: Add the Billing Zip Code as a Custom Field in Industries CPQ Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-add-the-billing-zip-code-as-a-custom-field-in-industries-cpq-cart.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-add-the-billing-zip-code-as-a-custom-field-in-industries-cpq-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cddbc9e09d46ac04903498f913fa9be9e288b7f4e178cce2b5efe842ce9bd565
products:
  - Industry Solutions
---
# Add the Billing Zip Code as a Custom Field in Industries CPQ Cart

In this task, Felix needs to create a Field Setting so that getCartsItems (called when the cart is loaded) and postCartsItems (called when you click Add to Cart) APIs return the Billing Zip Code field and it displays in Industries CPQ Cart.

1.  Go to **Setup**.

2.  In the **Quick Find** box, type `Custom Settings`.

3.  Click **Custom Settings**.

4.  Click **Manage** next to **Field Settings**.

    ![](https://developer.salesforce.com/docs/media/image101.png)

5.  Click **New**.

6.  Enter the following for the new Field Setting:

    | Field       | Entry                 | Notes                  |
    | ----------- | --------------------- | ---------------------- |
    | Name        | Billing_Zip_Code\_\_c |                        |
    | Feature     | CPQV2                 | Links to the CPQ APIs  |
    | Field Name  | Billing_Zip_Code\_\_c | API name of the field  |
    | Inclusion   | (checked)             |                        |
    | Object Name | OrderItem             | API name of the object |
    | Sequence    | 1                     |                        |

    ![](https://developer.salesforce.com/docs/media/image102.png)

7.  Click **Save**.

8.  Close the Setup browser tab.

See [Test in Industries CPQ Cart](https://developer.salesforce.com/docs/industries/cme/guide/comms-test-in-industries-cpq-cart.md).
