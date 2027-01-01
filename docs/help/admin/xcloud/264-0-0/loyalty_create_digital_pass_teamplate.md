---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce5bea772f93ccd3c37c59b6679945e36f88940fb80ee404477af48ae012e7bc
title: Create a Digital Pass Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_create_digital_pass_teamplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_digital_pass_teamplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22cff2d8b869b6dae829c22ef8ba7ad5e1171ff89b5f54b4e3354c49f6fa23e0
description: Create a digital pass template to connect the static designs on Google's console and the dynamic data stored in Salesforce. This template defines the static design and layout of the pass.
products:
  - Loyalty Management
release: "264"
---
# Create a Digital Pass Template

Create a digital pass template to connect the static designs on Google's console and the dynamic data stored in Salesforce. This template defines the static design and layout of the pass.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

1. From the App Launcher, search and select **Digital Pass Templates**.
2. Click **New**.
3. Enter the name of the template.
4. Select Google as the service provider.
5. Select the type of template.
    - Use the **Loyalty** template to create a digital version of loyalty membership card that stores the loyalty program member profile information.
    - Use the **Gift Card** template to create a digital version of the member’s vouchers which includes details such as voucher code, value, and expiry date.
6. Enter the service provider template identifier which is the ID of the external template used by the digital pass.
7. Enter a description for the digital pass template.
8. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note You can add custom parameters to the template based on your business requirements. For example, if you want to display tailored information on the digital pass, you can add custom paramters.

Activate the digital pass template to make it available. After you create the template, the details include the template status. If activation fails, the Status Reason field provides specific details regarding the failure.