---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b49edcfe94d8c25f2355ce921e517d1978fa789b050dc75fabba9e5bc32a4d0e
title: Creating a CSC UI Configuration Manually
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-creating-a-csc-ui-config-manually.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-creating-a-csc-ui-config-manually.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fde86aa6ab43331c9df56dc4931ad7c59139985c7dad69d34d57f291d678ff5
products:
  - B2C Commerce
---
# Creating a CSC UI Configuration Manually

Create a UI configuration by entering it manually. The agent must have the necessary permissions.

1.  Select **Administration** > **Site Development** > **Customer Service Center Settings**.

2.  Select the customizable area.

    - Basket view
    - Basket billing address
    - Basket billing address view
    - Basket shipping address
    - Basket shipping address view
    - Customer address book
    - Customer address create
    - Customer address edit
    - Customer baskets
    - Customer create
      - Add or update form fields to capture additional customer information for the account. For example, birthday, phone number.
    - Customer edit
    - Customer order history
    - Customer search
    - Customer summary
    - Order billing address view
    - Order payment instrument
      - Update to reorder form fields for payment capture
    - Order search
      - Update to display additional fields for order search
    - Order shipping address view
    - Order summary
    - Price adjustment
      - Update reason codes for manual price adjustments
    - Product detail
      - Display product content, such as short or long descriptions and other product attributes
    - Product search - Display additional product content and attributes on product search result sets

      **note:** All customizable address areas must be updated if you want to include country and state/province values in the address form fields on the UI.

3.  Enter or edit the configuration.

4.  Click **Save**.
