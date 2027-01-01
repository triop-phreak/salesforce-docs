---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c8d247653d9d8b83fb42d7554e5ed3545101da17e472e67e2ce9070702a1a1b
title: Configure Payment Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f069606387d2ee7a115d8709ed3c09f255b8a0e6ceaaacd2bde0a29bdebbfb7
description: The Payment Method object stores credit card or other payment processing information for an account. You can configure the card and bank account types available for selection when adding new payment methods.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Payment Methods

The Payment Method object stores credit card or other payment processing information for an account. You can configure the card and bank account types available for selection when adding new payment methods.

Before deploying Vlocity, set up the picklists in the Payment Methods and Payment Adjustment objects. For more information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=sf.updating_picklists.htm&type=0&language=en_US&release=206.15) in the Salesforce Help.

To configure payment methods:

1. From Setup, in the **Quick Find** box, enter Objects.
2. Click **Objects**.
3. Click **Payment Method**.
    
    ![The Payment Method page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_paymentmethod.jpg)
    
    The **Custom Fields & Relationships** related list contains the fields that specify information about payment methods, including:
    
    - **Active** specifies if a payment method is active or inactive.
    - **Bank Account Type** specifies the type of bank account from which a customer can make a payment.
    - **Card Type** specifies the type of credit card the customer can use to make a payment.
    - **Method Type** specifies the type of payment.
    - **Primary** specifies if a payment method is the primary payment method.
4. In the Custom Fields & Relationships related list, click the field label to edit its data.
5. Make any necessary changes.
6. Click **Save**.