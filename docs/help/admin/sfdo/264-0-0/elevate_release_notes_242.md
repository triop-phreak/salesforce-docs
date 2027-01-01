---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fbc302988b0b3a92de856774a2e8cbf6efe471c3c6979dd0802346ee5179df3
title: Elevate Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/elevate_release_notes_242.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.elevate_release_notes_242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 496d28afb1320ef08f415e5dec960d7ee620603a048f42c42aa135d465d2ebe1
description: Learn what's in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.
products:
  - Education
release: "264"
---
# Elevate Release Notes

Learn what's in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.

- **[Critical Changes](https://help.salesforce.com/s/articleView?id=sfdo.elevate_release_notes_242.htm&release=264.0.0&type=5)**  
    Elevate-connected Recurring Donations can now receive a Failing status when your gateway can't process a recent installment.
- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.elevate_release_notes_242.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.

## Critical Changes

Elevate-connected Recurring Donations can now receive a Failing status when your gateway can't process a recent installment.

To see this status update in Nonprofit Success Pack (NPSP):

1. Add or activate “Failing” in the Status picklist on the Recurring Donation object. If you previously added “Failing (Retrying)”, update that picklist value to “Failing”.
2. In **NPSP Settings** | **Recurring Donations** | **Status to State Mapping**, map the Failing status to the Active state.

## Changes

Learn about the enhancements in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.

### Gift Entry Enhancements

Learn about the improvements for gift entry in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.

- Enter a batch of Elevate-connected recurring donations using Gift Entry. To use this feature in your org, give your users Read and Edit access to the Allow Recurring Donations field on the NPSP Data Import Batches object. Learn more in [Enter Gifts in Gift Entry](https://help.salesforce.com/s/articleview?id=sfdo.npsp_enter_gifts_in_ge.htm).
- You can now use ACH as a payment method when entering batches of gifts.
- Elevate Advanced Edition users can now select the processing gateway for batch templates in Gift Entry. To use this feature in your org:
    
    1. Turn it on in **NPSP Settings** | **System Tools** | **Elevate Gateway Management**.
    2. Adjust the gateway in the Elevate Field Bundle in Gift Entry templates.

### Gateway and Payment Method Enhancements

Learn about the improvements for gateway and payment methods in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.

- Process ACH bank transfers with Stripe. To use this new payment method, edit your Stripe gateway and turn on ACH as a payment method. Learn more in [Manage Gateways](https://help.salesforce.com/s/articleview?id=sfdo.el_manage_gateways.htm). Stripe charges an extra verification fee for ACH transactions; contact Stripe to learn more.
- Donors can now select ACH bank transfer as a payment method on Giving Pages set up with the Stripe gateway. To provide this payment method for your donors, turn on the ACH payment method in individual Giving Pages. Learn more in [Create or Edit a Giving Page](https://help.salesforce.com/s/articleview?id=sfdo.el_create_edit_gp.htm).
- Customize the frequency and number of times Elevate tries to process failed recurring donation installments. Learn more in [Configure Elevate Settings](https://help.salesforce.com/s/articleview?id=sfdo.el_settings.htm).
- Elevate now automatically updates credit cards for recurring donations that are processed by Stripe, iATS, Worldpay VAP Platform, and Paya Sage. If your donor's card number or expiration date changes, Elevate receives the updated information without a lapse in installment payments.
- Elevate Advanced Edition admins can now add Paya Sage as a gateway.

### Other Enhancements

Learn about other improvements in Elevate-NPSP Connector (version 1.30) and Elevate in Spring '23.

- Pause an Elevate-connected recurring donation within NPSP. Learn more in [Pause a Recurring Donation](https://help.salesforce.com/s/articleview?id=sfdo.npsp_pause_a_recurring_donation.htm).
- Issue partial refunds of Elevate-connected donations in NPSP. Learn more in [Manage One-Time Donations in NPSP](https://help.salesforce.com/s/articleview?id=sfdo.el_manage_one-time_donations.htm).