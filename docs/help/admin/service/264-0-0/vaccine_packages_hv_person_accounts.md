---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e991a31ad4490222a7e5883c3f11527cfa87ac4944eb3f9e544b0162c49d59c
title: Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_hv_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_hv_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e474cf9806ddd8302fc47d12bef5a75ecd79d08e2ff45cec0a68d133fa7c9858
description: If your org has the Person Account enabled, when a user submits a health verification, PersonAccount and visitor are created.
products:
  - Salesforce Platform
release: "264"
---
# Person Accounts

If your org has the Person Account enabled, when a user submits a health verification, PersonAccount and visitor are created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

## Out-of-the-Box Functionality of Person Accounts

When an org enables the person account, a PersonAccount record type gets created automatically.

The person account record that gets created automatically uses the PersonAccount record type by default. The name of the record type is tracked on a custom setting and can be modified.

If your org uses the PersonAccount record type for business reasons that are outside of the health verification process, you can create a record type specifically for health verifications on the Person Account object.

- **[Create a Health Verification Record Type on the Person Account Object](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_create_hv_person_account.htm&release=264.0.0&type=5)**  
    Optionally, you can create a record type specifically for health verifications on the Person Account object.

#### See Also

- [Custom Triggers](https://help.salesforce.com/s/articleView?id=service.safety_cloud_custom_fields.htm&release=264.0.0&type=5 "Safety Cloud includes the custom triggers listed and described here.")
- [Email Templates and Notifications](https://help.salesforce.com/s/articleView?id=service.safety_cloud_email_notifications.htm&release=264.0.0&type=5 "Safety Cloud supports sending emails to Slack and using email templates to optimize communications.")
- [QR Code Generation](https://help.salesforce.com/s/articleView?id=service.safety_cloud_qr_code_gen.htm&release=264.0.0&type=5 "Safety Cloud generates QR codes when criteria on the Occasion Access Setting match data on an individual’s Health Verification record for the same Occasion.")
- [Configure Safety Cloud to Generate QR Codes Automatically](https://help.salesforce.com/s/articleView?id=service.safety_cloud_configure_qr_code_gen.htm&release=264.0.0&type=5 "You can configure Safety Cloud to generate QR codes automatically for Health Verification records that meet a defined criteria.")
- [Safety Cloud Integrations](https://help.salesforce.com/s/articleView?id=service.safety_cloud_integrations.htm&release=264.0.0&type=5 "You can integrate Safety Cloud with other systems to help manage various aspects of your event, such as event attendance, testing, and communications. System integrations are optional. You can generate a Health Verification without any integrations.")
- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5&language=en_US)
- [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US)