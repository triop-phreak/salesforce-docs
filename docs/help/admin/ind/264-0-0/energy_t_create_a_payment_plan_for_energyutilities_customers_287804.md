---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cff76ff91d708ab7d322e053e8e388af7005b72e417c58c369009e95d5693b8
title: Create a Payment Plan for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_create_a_payment_plan_for_energyutilities_customers_287804.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_create_a_payment_plan_for_energyutilities_customers_287804.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7486181d1ede35a0f6a65253ea986a4462eeda39f9c6125e3a6f49c3388cb5a
description: Set up payment plans to help your customers meet their billing obligations. Salesforce calculates payment installations based on factors such as balance amount, payment frequency, number of installations, and any down payment that the customer has made. After you enter this information, Salesforce calculates the installation amount.
products:
  - Energy and Utilities
release: "264"
---
# Create a Payment Plan for Energy & Utilities Customers

Set up payment plans to help your customers meet their billing obligations. Salesforce calculates payment installations based on factors such as balance amount, payment frequency, number of installations, and any down payment that the customer has made. After you enter this information, Salesforce calculates the installation amount.

The Create Payment Plan process guides your account managers through the steps to create a payment plan. Start the process flow by selecting the Create Payment Plan Action on the console after you have identified the account.

An account manager selects the amount to include in the payment plan, either the past due balance or the full account balance. Salesforce calculates the Installment Amount by dividing the Payment Plan Total by the number of installments. You may enter a Down Payment Amount, which triggers the Installment Amount to recalculate.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, click **Create Payment Plan** from the Actions menu.
3. On the Overwrite Payment Plan page, select Yes for the question **Would you like to overwrite existing Payment Plan?** If you select No, the workflow exits.
4. Enter the Set Up Payment Plan information.
5. Notice that the **Installation Amount** is automatically calculated based on the input of the above fields.
    
    ![Set Up Payment Plan page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/create_payment_plan.png)
6. Click **Next**.
7. Click **Finish**.

A new payment plan is created for the customer with the installation amount distributed over the specified period.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

For system administrators: If the Account Balance information is retrieved from an external system, map the data to an Account Balance External Data Object that includes these fields:

- Account Balance
- Past Due Balance
- Due Date
- Past Due Date
- Current Balance
- Current Balance Due Date