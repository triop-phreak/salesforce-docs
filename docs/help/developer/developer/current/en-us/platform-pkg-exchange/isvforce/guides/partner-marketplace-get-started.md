---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d47522800477876cf5520b072ddf782d17b325e9fe31d1e05e7cb8b37edc95e
title: Get Started with the AgentExchange Go-To-Market App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea9f11f9021ee9b8a4dc2a0378f8b4b704e35aab54dd6416bbb594eb808eb5d0
products:
  - AppExchange
---

# Get Started with the AgentExchange Go-To-Market App

Now that you understand what the Go-To-Market (GTM) app is and how it works, it’s time to learn how to use it. We cover the main steps, from creating your account to receiving payouts. To see the GTM app in your Partner Business org (PBO), submit your interest to Salesforce. Our Partner team reviews your application and contacts you to get started.

**Audience:** ISV Partners Using the Go-To-Market (GTM) App

| User Permissions Needed                                            |                                              |
| ------------------------------------------------------------------ | -------------------------------------------- |
| The view and configure the AgentExchange Go-To-Market app:         | View AgentExchange Go-To-Market app          |
| To read and create Offers from the AgentExchange Go-To-Market app: | Manage AgentExchange Go-To-Market app Offers |

**important:** You must include the permissions in a permission set and assign it to users. To do so, follow the steps in [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5). To have users who manage Offers, but can't create them, include only the Manage AgentExchange Go-To-Market app Offers perm in their permission set. If a user should be able to create Offers, add both permissions to their permission set.

## Onboard to the AgentExchange Go-To-Market App

Before you can see the Go-To-Market (GTM) app in your PBO, submit your interest and receive approval.

1.  Confirm your eligibility: Check to make sure that you meet the criteria listed in Prerequisites and you've reviewed the [Prerequisites and Considerations](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-considerations-prerequisites.md).

2.  Submit your interest: Contact your Partner Account Manager (PAM) or contact Salesforce Customer Support.

3.  Wait for confirmation: Our team will review your submission and follow up with next steps and onboarding details.

## Locate the Go-To-Market App

To start, access the Go-To-Market (GTM) app in your Partner Business org (PBO). The app contains the tools that you must configure your Products, create Offers, and view invoices and payouts.

From the App Launcher, enter `Go-To-Market App` in the search box and select **AgentExchange Go-To-Market App**.

## Create and Connect Your Stripe Account

Salesforce uses Stripe to facilitate payment processing within the Go-To-Market (GTM) app. The app requires a Stripe account to use specifically with the GTM app. Stripe handles invoicing, payment processing, and automated payouts for transactions that occur within the app.

### Step 1: Create Your Stripe Account

1.  From Setup, in the Quick Find box, enter `AgentExchange Go-To-Market App`, and select it.

2.  From the GTM app, next to Create a Stripe Account, click **Create a Stripe Account** to go to Stripe.

3.  Stripe creates your automatically. You can see a success confirmation message at the top of the page.

To create a Stripe account for use with the GTM app, agree to Stripe’s terms of service.

### Step 2: Connect Your Stripe Account

1.  Next to Connect the Stripe Account, click **Manage Connection**.

2.  You’re automatically redirected to Stripe’s onboarding setup page. Enter your email address and phone number.

3.  Verify your information with the code provided.

4.  Fill in your business type details.

5.  Fill in your business tax information and essential details.

6.  Fill in your personal details.

7.  Select an institution where Stripe sends your payments.

8.  Enter your W-9 form information.

9.  Click **Submit**.

10. Verify that your information is correct and then click **Agree and Submit**.

Your Stripe account for the GTM app is ready to go. If you have trouble or questions, check out the [Stripe documentation](https://docs.stripe.com/connect/custom/hosted-onboarding) for more information.

### Step 3: Manage Your Go-To-Market App Account

You can view and edit the company and personal information that you used to create your Stripe account from the Account Management tab. Account Management is where you find all your business details, including business type, address, phone number, public details, and account representation.

## Create and Connect Products

Products form the foundation of your GTM app configuration. Every Offer and Order references a Product created in your Partner Business org (PBO). Create Products and list them as External Products, or map them to managed package licenses for Partner Applications approved for distribution through the GTM app. To create Products, make sure that the corresponding Partner Application is approved for distribution via the GTM app and listed as a Product in your Partner Product Catalog.

### Create Products

Create a Partner Provision Product (PPP) record for each item you plan to sell through the GTM app.

1.  From the GTM app, go to the Provisionable Products tab.

2.  Click **New**.

3.  Choose the type of Product.

4.  Choose a charge type. Salesforce packages are always billed on a recurring basis, monthly. External Products can be billed on a recurring basis or as a one-time payment, upfront.

5.  Enter a Product name. We suggest a customer-friendly name, as this label is the product name that appears on the customer-facing invoice.

6.  Select and associate a Partner Product Catalog. This list includes Products that you currently offer through Salesforce for distribution via the GTM app.

7.  If you’re creating an External Product - Professional Service, choose the appropriate Product category for tax classification.

8.  Enter a description for the Product or how the unit pricing works if it’s an External Product. This appears in the Offer item for the customer.

9.  When adding an External Product, you must attest that the Product category you selected matches your offering.

10. Save your Product.

After saving, the Partner Provision Product becomes available for mapping package licenses and including in Offers.

### Map Salesforce Package Licenses to Products

Each Partner Application - Salesforce Package type Product maps to the corresponding license in your managed package. Mapping makes automated provisioning possible when a customer purchases your Product.

To map a Partner Product license:

1.  From the Products tab, select a Product.

2.  Go to the Related tab.

3.  In the Partner Product Licenses section, select **New**.

4.  The Product you selected in step one auto-populates.

5.  Enter the Package License ID, for packaged licenses, or the Permission Set ID, for permission set licenses.

6.  Save your changes.

Map all Partner Product licenses that you want to include for provisioning in the managed package.

## Create and Send Offers

After you create Products and map any Salesforce packages to licenses in the GTM app, you can begin creating Offers to send to customers. An Offer represents the terms that a customer reviews and accepts within their Salesforce org. When a customer accepts an Offer, Salesforce automatically generates an Order and issues an invoice on your behalf. There are two Offer types, Initial and Add-On. Initial Offers represent a new Offer and Order terms, whereas add-ons represent an addition to an existing Order.

**note:** Currently, the GTM app supports:

- Net-new customers sales
- Order terms are 12 months by default, with 1-11, 24, and 36 months supported for enabled Partners.
- NET30 payment terms
- Upfront annual billing

### Create an Initial Offer

Use the Offers tab to create Offers, configure pricing, and send Offers to customers for review.

1.  From the GTM app, go to the Offers tab.

2.  Click New.

3.  Search for and select your customer. The Offer type fills automatically. If you have an active Order with the customer, the available Offer type options are **Add-On** and **Renewal**. If not, the type is **Initial**.

4.  Enter the Offer details that you previously negotiated with the customer.

    1.  Select an opportunity, if applicable.

    2.  Select your Partner Term Set.

    3.  For Order Term, enter the number of months from 1 to 12. The default is 12 months. If multi-year Order terms are enabled for your account, you can select `24` or `36`. Multi-year terms aren't available by default. Work with your PAM to have them enabled for your account.

    4.  Enter the Service Start Date. This is the date that the service starts if the customer accepts the Offer.

    5.  Enter the Valid Until date, which indicates the date the Offer expires.

    6.  Enter your Partner PO Number and Customer PO Number, if applicable.

**note:** Billing frequency depends on Order Term length. 1-12-month Order Terms bill upfront. 24-month and 36-month multi-year Order Terms bill annually, once per year over the Order Term.

5.  Enter the terms and conditions for the Offer.

6.  Enter the customer details.

7.  Enter the Customer Org ID where your licenses apply.

8.  Enter the Offer Recipient Email Address and a separate Billing Email Address, if applicable.

    Both email address fields receive an email with the sent Offer. The Recipient Email Address field indicates the person either approving or rejecting the Offer. Use the Billing Email Address to send a copy of the Offer to the person responsible for accounting, typically in the finance department. This email also receives the Stripe invoice.

9.  Click **Save**. The Offer remains in draft status until you add Products and send it.

To add a Product to the Offer:

1. From the GTM App, go to the Related tab.
2. In the [Offer Line Items] related list, select New.
3. Select the Product.
4. For a one-time charge type, enter a flat price per unit and an end date for that Offer line item. Both are required.
5. Save your changes.

### Create an Add-On Offer

Use Add-On Offers to sell more licenses or entirely new Products to your existing GTM app customers, mid-contract. When you create an Add-On Offer, the system ties it to your customer's existing Order and populates the end date to match the existing Order Term. The subtotal is calculated automatically and prorated based on the Add-On Order start date and the initial Order Term end date.

1.  From the GTM app, go to the Partner Offers tab.

2.  Click New.

3.  Select your customer. When the system detects an existing Order, the Offer type defaults to Add-On and pulls information from the initial Order. You can edit:

    1.  Partner PO Number

    2.  Customer PO Number

    3.  Order Start Date

    4.  Valid Until Date

    5.  Opportunity

    6.  Email Recipient

    7.  Terms

4.  Click **Save**. The Offer remains in draft status until you add Products and send it.

### Create a Renewal Offer

Create a Renewal Offer to keep your customer relationship active before it lapses. A Renewal Offer replaces the customer's current Order: it pre-populates with the customer's full current entitlement, the initial Order and all Add-On Orders, so you adjust Products, quantities, pricing, and contract terms instead of rebuilding the Order from scratch. When the customer accepts, Salesforce invoices the customer one day before the Order Term anniversary date, and provisioning runs automatically on the anniversary date.

**note:** A Renewal Offer is a complete cancel-and-replace action. Include every Product and license that the customer keeps going forward. The system de-provisions any Product left off the Renewal Offer. On the new service start date, Salesforce calculates the net license delta for the account and provisions or de-provisions licenses to match.

1. From the GTM app, go to the Partner Offers tab.

2. Click **New**.

3. Select your customer. When the system detects an existing Order, set the Offer type to Renewal. The offer pre-populates with the customer's current entitlement.

4. Review the pre-populated Offer items. Edit Products, quantities, and unit prices.

5. Update the remaining Offer Details as needed, including the Order term, Partner PO Number, Customer PO Number, Valid Until Date, and Offer Recipient Email Address. You can't change the Service Start Date on a Renewal Offer. It's automatically set to the Order Term anniversary date.

6. Click **Save**. The Offer remains in draft status until you add Products and send it.

After you add Products (see Add Products to an Offer), review the summary of changes. This summary highlights the Product, quantity, and pricing changes between the customer's current Order and the Renewal Offer. Confirm the changes before you click **Send to Customer**.

#### Example

A customer's current Order includes 10 licenses for Product A and 5 licenses for Product B. Their Renewal Offer includes only 10 licenses for Product A. When the customer accepts, Salesforce de-provisions the 5 Product B licenses on the new service start date.

#### Enable Renewal Expiration Notifications

For new and existing Partners, the Partner Order expiration notifications are disabled by default. Because these notifications are flow templates, you must clone a template before you can activate it.

To enable the notifications:

1. From Setup, enter Flows in the Quick Find box, and select Flows.

2. Locate the Go-To-Market renewal Partner Order expiration flow template and open it.

3. Select Save As New Flow.

4. Open the cloned flow, enter a name and label for the flow, and then click **Activate**.

### Clone an Offer

Clone an offer to create a draft for the original offer type without re-entering the details. The cloned offer has the same offer type as the original. Salesforce copies the products, quantities, unit prices, billing frequency, contract term, and terms and conditions, so you update only what changed.

Clone an offer to:

- Revise an offer when the terms change, the offer expires, or the customer rejects it.
- Send an add-on or repeat-purchase offer to a customer who has an active contract.

**note:** When you clone an offer, Salesforce creates a separate draft offer and leaves the original offer unchanged. To send similar terms to a different customer, create an offer for that customer.

1. From the AgentExchange GTM app, go to the **Offers** tab.

2. Open the Partner Offer that you want to clone.

3. Click **Clone Offer**.

4. In the **Clone Partner Offer** window, review the details copied from the original offer. **Customer** and **Offer Type** are read-only.

5. Update the details that changed, such as **Contract Term**, **Partner PO Number**, **Customer PO Number**, **Offer Recipient Email Address**, and **Terms and Conditions**. If needed, update the **Service Start Date** and **Valid Until** date.

6. Save your changes. Salesforce creates the clone with Draft status.

7. From the **Related** tab of the clone, review the Partner Offer items copied from the original offer. Update quantities and unit prices, or add products.

8. When the offer is ready, review and send it to the customer. The clone remains in Draft status until you send it.

**Example**

An offer for 10 Product A licenses expired before the customer responded. Clone the expired offer, update the **Service Start Date** and **Valid Until** date, and send the cloned offer. The clone keeps the product, quantity, and price details.

### Add Products to an Offer

1.  From your draft Offer, go to the Related tab.

2.  From Partner Offer Items, click **New**.

3.  Search for and select a Partner Provision Product (PPP).

4.  Enter a Product quantity and unit price per month.

5.  Optionally, enter a Partner PO Number.

6.  Click **Save**.

7.  Repeat steps two through six to add more Products.

#### Example

If you’re adding Products to an Add-On Offer, you can increase the amount of an existing Product or select a new item. If you add Products, they are in addition to the Products previously sold via the existing Order. For example, if the existing Order included 10 licenses for Product A, and you add 15 licenses for Product A to an Add-On Order, your customer now has 25 licenses for Product A.

### Review and Send Offers

Before sending the Offer to your customer, carefully review all details. After an Offer is sent via the GTM app, it can’t be edited or withdrawn during the Offer period. It’s important to validate everything up front, before you click send.

1.  Carefully review:

    1.  Product quantities and unit prices

    2.  The contract start date

    3.  Billing and Offer recipient email addresses

    4.  Total Offer amount

    5.  Included Products

2.  Ask your customer:

    1.  To follow the steps outlined in [Receive Private Offers from AgentExchange Partners](https://developer.salesforce.com/docs/atlas.en-us.appExchangeInstallGuide.meta/appExchangeInstallGuide/appexchange_install_private_offers.htm).

    2.  To check that the email addresses entered for the Offer Recipient and Billing Email Address fields have user records in the customer’s org. Those user records must have the Manage Billing user permission.

    3.  If they qualify for tax exempt status. If yes, ask if they’ve provided Salesforce with a tax exemption certificate in the past or confirm that they’ve done so before accepting the Offer. Tax exemptions can’t be applied after the customer accepts the Offer.

3.  When the Offer is ready and reviewed, click **Send to Customer**.

The customer receives an email directing them to their Salesforce org, where they can accept or reject the Offer. After you send the Offer, the status moves to sent and you can’t edit the Offer.

### Manage Offers

The Partner Offers tab provides a place to view and manage all existing Offers. The list view shows key details such as status, customer information, and contract terms. This view helps you monitor which Offers are awaiting customer action and which were accepted and converted into Orders.

To get a more detailed view, including Products and pricing, and customer contract information, select an Offer and select the Offer Details tab.

#### Offer Statuses

As your Offer moves through the cycle, you can track its progress via the status field. Each status indicates a different Offer state and can be helpful for understanding both current and historical Offer information.

| Status    | Description                                                                                                                                                                                         | Use                                                                                                                                                                                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Draft     | New Offer created and still editable.                                                                                                                                                               | Make edits before sending your Offer. When an Offer moves to a status other than draft, it can’t be edited.                                                                                                                                                                      |
| Sent      | Offer sent to the customer and waiting for customer action.                                                                                                                                         | If the status is sent, the customer hasn’t acted. Watch for this change to see when a customer responds to the Offer.                                                                                                                                                            |
| Withdrawn | Offer withdrawn from consideration before customer responds.                                                                                                                                        | If the customer hasn’t responded by accepting or rejecting an Offer, it can be withdrawn. Withdrawing the Offer means that the customer can’t respond and the Offer is void. Withdrawal can’t be reversed. If you want to continue the transaction, you must create a new Offer. |
| Accepted  | The customer accepts the Offer and a corresponding Order is created.                                                                                                                                | Now, your Offer becomes an Order and continues its journey through the lifecycle.                                                                                                                                                                                                |
| Rejected  | The customer rejects the Offer.                                                                                                                                                                     | The rejected status provides historical visibility.                                                                                                                                                                                                                              |
| Error     | There’s a problem related to the Offer. Example error causes: <ul><li>Salesforce couldn’t send the Offer</li><li>The customer hasn’t opted in to receive Offers</li><li>Validation errors</li></ul> | The error status provides insight into issues that occur with an Offer. Customers or Partners can address some errors, Salesforce must address others.                                                                                                                           |
| Expired   | The Offer expired before the customer responded.                                                                                                                                                    | The expired status provides historical visibility.                                                                                                                                                                                                                               |
| Void      | The Offer is void and neither the customer or the Partner can take action on it.                                                                                                                    | The void status is an automated process used by Salesforce to nullify an Offer.                                                                                                                                                                                                  |

## View and Track Orders

To view your Orders, go to the Orders tab. From there you can see a list of your Orders, including the provisioning status, timeline, and Order subtotal. You can select an Order ID to open the record and see a comprehensive view of the Order details. From the Related tab, you can find a list of the Products included in the Order and Order transactions.

### Partner Order Statuses

Similar to Offers, you can track Order progress via the status field.

| Status     | Description                                                                                                                                             | Use Case                                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| New        | Salesforce creates an Order in the GTM app, but the Order hasn’t fully synced into Salesforce’s internal systems.                                       | Use this status to see when a customer accepts an Offer.                                                                                     |
| Processing | The Order is in Salesforce’s internal systems for further processing and activation.                                                                    | Provides visibility into successful Order activation.                                                                                        |
| Activated  | Salesforce processes and activates the Order. On the start date, Salesforce provisions the Order and, within a day of the start date, sends an invoice. | Provides visibility into successful Order activation.                                                                                        |
| Error      | There’s a problem related to the Order. Example error causes: <ul><li>Salesforce couldn’t process the Offer</li><li>Validation errors</li></ul>         | The error status provides insight into issues that occur with an Order. The Partner can address some errors, Salesforce must address others. |
| Expired    | Order end date is in the past.                                                                                                                          | Provides historical context for past Orders.                                                                                                 |

### Track Changes with Field History Tracking

Turn on field history tracking for GTM app objects to see who changed a field, when, and what the old and new values were. Salesforce tracks only the fields that you select. Salesforce doesn't track any fields by default.

**User Permissions Needed**

To turn on field history tracking: Customize Application permissions

You can turn on field history tracking for these GTM app objects:

- AgentExchange Go-To-Market App Contract Term
- AgentExchange Go-To-Market App Product Catalog
- Partner Customer
- Partner Invoice
- Partner Offer
- Partner Offer Item
- Partner Product License
- Partner Provisionable Product
- Partner Tenant
- Partner Tenant Package
- Partner Tenant Package License
- Partner Tenant Permission Set License
- Subscriber Offer
- Subscriber Offer Item

Every GTM app object has a default limit of 20 tracked fields.

1. From Setup, in the Quick Find box, search for Object Manager, and then select **Object Manager**.
2. Select the GTM app object that you want to track.
3. Select the fields to track.
4. Save your changes.

After you save your changes, tracked field changes appear in the Related tab of the Partner Offer record page in the GTM app.

**note:** Salesforce records changes to the selected fields from that point forward. Changes made before you turned on tracking aren't recorded.
