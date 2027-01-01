---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7acef09d3a1bf24fef0da9c6f8bc6e018aca80c4223520705bf9b4c2d43e0b84
title: Sequence Numbers in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_sequence_numbers.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_sequence_numbers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b404dba99ea4664af2e78b9cdf1878b9bbf7c8a89d826ed25be8dc391e35a4e
description: Use B2C Commerce to configure sequence numbers for both single sites and entire orgs. B2C Commerce uses sequence numbers as unique identifiers for automatically generated object instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sequence Numbers in B2C Commerce

Use B2C Commerce to configure sequence numbers for both single sites and entire orgs. B2C Commerce uses sequence numbers as unique identifiers for automatically generated object instances.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Order numbers are associated with shipment and invoice numbers. If order numbers are site-specific, then invoice and shipment numbers are also site-specific by default.

If external, third-party apps manage your customer and order data across your org, we recommend that you manage sequence numbers on an org-wide basis.

Select Unique per Organization when all sites share one numbering scheme. Select Unique per Site when each site needs its own numbering scheme.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Generated sequence numbers are always unique within each object type, but aren’t necessarily sequential. A generated number can be higher or lower than a previously created number. As a result, sorting objects by generated sequence numbers doesn’t always sort them in their order of creation.

#### See Also

- [Order Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences.htm&release=264.0.0&type=5 "Select how Salesforce B2C Commerce processes orders.")
- [Gift Certificate Site Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_gift_certificate_site_preferences.htm&release=264.0.0&type=5 "Set the site preferences that control gift certificate emails and exports in Business Manager.")

## Configure Sequence Numbers for Orders and Gift Certificates

Choose whether order numbers and gift certificate merchant IDs are unique per organization or unique per site. If you choose organization, define the sequence number format for your entire organization.

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **Site Preferences** | **Sequence Numbers**.
3. For the order number and gift certificate merchant ID, select **Unique per Organization** or **Unique per Site**.
    
    Select a different option for each setting. If you set either to be unique per organization, the organization default applies to all sites.
4. Click **Apply**.
5. If you selected **Unique per Organization**, in Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
6. Go to **Global Preferences** | **Sequence Numbers**.
7. Enter a global sequence number format for each sequence.
8. Click **Apply**.

## Configure Sequence Numbers for Customer IDs

Configure a sequence number scheme for customers. You can configure this number scheme either globally or for each customer list.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Customer Lists** and select your site.
3. In **Customer Number Sequence**, select how you want sequence numbers to behave.
    
    - **Unique per Organization** (recommended): The customer sequence numbers are unique across the organization and share configuration.
    - **Unique per Customer List**: The customer numbers are formatted differently per customer list, which can cause problems later if you combine customer lists.
4. If you set sequence numbers for each customer list, enter a start value and a pattern for the format of your sequences.
5. Click **Apply**.

## Define Sequence Number Schemes

A sequence number scheme has multiple parts.

1. Define a starting number for your sequence.
2. Format all the sequence numbers so that they start at an appropriate value.
3. To reflect your company's needs, define special formatting.
4. Change the format by using this formula.
    
    ```
    <prefix>{0,number,00000000}<suffix>
    ```
    
     
    | Parameter | Description |
    | --- | --- |
    | <prefix> | A static string or number that starts every order number. |
    | {0 | The next number in the sequence, which is formatted with the format pattern. |
    | number | A keyword that formats the number as a numeric value. |
    | 00000000 | The number of digits to include in the formatted number. |
    | <suffix> | A static string or number that ends every order number. |
    
    For example:
    
    `DW-{0,number,00000000}-05` translates to `DW-00000007-05`, where 00000007 is the next order number to be generated.
    
    `XX-{0,number,00000000}-AA-{0,number,00000000}-ZZ` results in a generated number like `XX-00000001-AA-00000001-ZZ`.