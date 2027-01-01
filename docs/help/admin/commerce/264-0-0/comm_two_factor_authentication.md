---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fe7e533c1026a6b32d633a30615367b6eee6d4eb6806d1ed33aa76248c07f7d
title: Secure Buyer Contact Updates with Two-Step Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_two_factor_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_two_factor_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5be899120cf21a65ad15c4a6eaa67639a165699b4bdf4a4bbe1437e36d136cd8
description: Secure buyer contact updates for a B2B Store with one-time passcodes (OTP). If a shopper changes their email address or phone number, an OTP is first sent to their current email address to confirm their identity. A second OTP is then sent to the new email address or phone number to verify the change. This process ensures that only authorized shoppers can update their contact details.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Secure Buyer Contact Updates with Two-Step Verification

Secure buyer contact updates for a B2B Store with one-time passcodes (OTP). If a shopper changes their email address or phone number, an OTP is first sent to their current email address to confirm their identity. A second OTP is then sent to the new email address or phone number to verify the change. This process ensures that only authorized shoppers can update their contact details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The buyer's username and email ID must match. If a buyer updates their email ID, then the username automatically changes to match the updated email ID.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Click **Buyer Access**.
4. Under Buyer Information Security, turn on **Two-Factor Authentication and Verification**.
5. Go to **Website Design** and then click **Experience Builder**.
6. From the list of pages, select **My Profile** page.
7. If you find these components, delete them: **(Deprecated) My Profile** and **(Deprecated) My Account Password**.
8. Drag the **Profile Details** component onto the page.
9. Save your changes.

After the preceding steps are done, shoppers are required to verify their email address and phone number. For any future changes to these contact details, an OTP will be sent to the shopper's existing email address for verification, and a separate OTP will also be sent to the new email address or phone number for confirmation of the change.

#### See Also

- [Use Experience Builder to Design a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&release=264.0.0&type=5 "Use Experience Builder for advanced design tasks, such as configuring store components, pages, or navigation. With Experience Builder, you can make the Commerce Store template yours by dragging components onto your page and customizing properties. Use the Commerce Store template to create B2B stores. You can add images and styles to your stores to create a unique experience for your customers. You can also add markup to the head of every page.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")