---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34c2d0583c6042f161c575bda8471cc06532803a675d2392f052c5aa0e14fcb2
title: Considerations When Setting Up and Using Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a6df3e171da14e740e7c257582ccca4e20f711b4e15e1608dbc2be69419d636
description: Before you set up and use Billing, keep these considerations in mind.
products:
  - Revenue Cloud
release: "264"
---
# Considerations When Setting Up and Using Billing

Before you set up and use Billing, keep these considerations in mind.

## Coexistence with Subscription Management

You can’t turn on Billing when Subscription Management is enabled in your Salesforce org.

## Impact of Turning Off Billing

If you set up Billing, and then turn it off:

- You can't access any Billing features, including APIs and objects.
- When you activate orders, billing schedules aren't created for order products.
- Asynchronous API requests that are waiting to be dequeued and invoice runs that are queued before turning off Billing fail because the related Billing objects aren't accessible. In this scenario, Revenue Transaction Error Log records aren't created because the Billing objects they’re created for are no longer accessible.
- If you turn off Billing before order activation and the initial orders don't have a billing treatment and a tax treatment, orders are activated without a billing treatment and a tax treatment. Else, they’re activated with the initial order's billing treatment and tax treatment.
- If you turn off Billing after order activation and those orders don't have a related billing policy, Billing uses the default billing and tax treatments of your Salesforce org for those orders.
- If you turn off Billing after order activation, billing schedules aren't created for any billing transactions.

## Required Billing Permission Sets

To avoid facing access issues after turning on Billing and before setting up Billing features, assign the Billing Admin and Billing Operations User permission sets to users with the System Administrator profile.

See [Assign Permissions to Access Billing Features](https://help.salesforce.com/s/articleView?id=ind.billing_permission_sets.htm&release=264.0.0&type=5 "Assign your users the required permission sets based on their persona, and for the APIs for which they need access.").

## Unsupported Orders

Billing also doesn't support Subscription Management orders.

## Required Values for Order Activation

After turning on Billing, order activation succeeds only if the Order records have values for the Bill to Contact, Billing Address, and Shipping Address fields. Order activation fails if any of these values are missing.

## Order Bill To Contact Field-Level Security

On enabling Billing, the field-level security for the Bill To Contact field of the Order object isn’t enabled automatically. You must manually [set the field-level security](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US) before cloning the Billing context definition.

## Designing Billing Policies

You must create and activate billing policies and their related records in this exact sequence because they’re inter-dependent:

- Create draft billing policies.
- Create the related billing treatments.
- Create the related billing treatment items.
- Activate the billing treatment items.
- Activate the related billing treatments.
- Activate the related billing policies.

See [Define Billing Policies and Billability Rules](https://help.salesforce.com/s/articleView?id=ind.billing_policies_and_treatments.htm&release=264.0.0&type=5 "Define billing policies, treatments, and treatment items to generate invoices that suit your sales models. Specify product billability rule criteria to define whether you want to bill your products in advance or in arrears, whether specific products are billed, and other conditions.").

## Designing Tax Policies

You must create and activate tax policies and their related records in this exact sequence because they’re inter-dependent:

- Create draft tax policies.
- Create the related tax treatments.
- Activate the tax treatments.
- Activate the related tax policies.

See [Tax Calculation for Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration.htm&release=264.0.0&type=5 "Configure how taxes are calculated on the billing amounts of your taxable products or services, or import tax amounts calculated by an external system.").

## Default Values

The default billing treatment, tax treatment, and legal entity selected on the Billing Settings page are applicable only to Billing.

See [Select Default Billing Treatment, Tax Treatment, and Legal Entity](https://help.salesforce.com/s/articleView?id=ind.billing_setup_default_records.htm&release=264.0.0&type=5 "If there's no billing policy specified for order products, the default billing treatment defines how those order products are billed. The default tax treatment is used with all order products unless overriden on specific order products or tax policies. The default legal entity is used with quotes and orders to calculate taxes unless overriden for specific quotes and orders.").

## Supported Languages

The Billing user interface is available in English and all the [fully supported languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&language=en_US).