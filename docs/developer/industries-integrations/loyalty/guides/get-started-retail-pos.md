---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d60c11f9eb7a084ab845ea0c4969f64ec35c2f3580c326ced0a4750773d913e
title: Set Up Integration With Retail POS APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/get-started-retail-pos.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/get-started-retail-pos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1399e792ba893a415716e638da77fdd0f1b59ea2323eb2a16203fdcfe1ee740b
products:
  - Loyalty Management
---
# Set Up Integration With Retail POS APIs

Use Loyalty Management Retail POS APIs to securely interact with a point of sale (POS) system to get member profile details, enroll individual members in a loyalty program, manage vouchers, and create accrual and redemption orders. You can integrate Loyalty Management with a POS system through Loyalty Management POS API Unlocked Package or through a combination of the unlocked package and Loyalty Management POS API Powered by MuleSoft.

- Loyalty Management POS API Unlocked Package: [Set up your Salesforce org](https://developer.salesforce.com/docs/industries/loyalty/guide/setup-unlocked-package.md), install the package, and then integrate Loyalty Management with a POS system. You can then make API requests from the POS system.
- Loyalty Management POS API Powered by MuleSoft: After you install the Loyalty Management POS API unlocked package, leverage your existing MuleSoft instance and connect with Salesforce.

This workflow explains the flow of the Loyalty Management POS API:![POS API Workflow](https://developer.salesforce.com/docs/media/lm-pos-workflow.png)

**Enroll a member to the loyalty program**
The operator enrolls a loyalty program member, and the POS device shows the member details along with the membership number.

**Retrieve member details**
The operator enters the membership number in the POS system and gets member details such as tier, member currency, tier group, and the redemption cost per unit.

**Retrieve voucher details**
The operator enters the membership number in the POS system and gets the details of vouchers issued to the member.

**Create accrual and redemption orders**
The POS operator enters order details and membership number in the POS system, and creates accrual orders. The order request can also include vouchers and points to be redeemed.

**See Also**

- [Loyalty Management Integrations API References](https://developer.salesforce.com/docs/industries/loyalty/references)
