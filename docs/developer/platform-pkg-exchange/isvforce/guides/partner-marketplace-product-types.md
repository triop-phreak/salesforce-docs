---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b14c4a2b88d0667a6d5d96a576b44661aaec4fd569bf337e9dc948e5c448cc8f
title: Understand Products in the Go-To-Market App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-product-types.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-product-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d291bc24670471d070872d11d200ab594539b2664ed3c11e508bf692b6b7b927
products:
  - AppExchange
---

# Understand Products in the Go-To-Market App

Every Offer and Order in the AgentExchange Go-To-Market (GTM) app is built on one or more Products. Products fall into two broad categories, Partner applications and external Products.

**Audience:** ISV Partners Using the Go-To-Market (GTM) App

Partner applications are Salesforce package licenses or Permission Set Licenses (PSLs) that Salesforce provisions once an Offer has been accepted.

External Products are SaaS Products and professional services that Partners deliver to customers. They come in two types: **External Product - SaaS** and **External Product - Professional Service**. The SaaS Products are not part of the Salesforce ISV Partner Program and are not built on the Salesforce Platform. Before you add either type to an Offer, review how the types differ and which pricing and tax options apply.

## What are Products?

A Product represents the thing that you sell; a license, an app, or a service. You create each Product in your Partner Business org (PBO) and configure it against an entry in the Partner Product Catalog (PPC).

All Offers and Orders are built on top of Products. An Offer contains one Product per line, and a single Offer can combine several Products. When a customer accepts an Offer, each Product line becomes part of the resulting Order.

When you create a Product, you choose one of three Product types:

- Partner Application - Salesforce Package is a native Salesforce managed package license or permission set license (PSL) that Salesforce provisions automatically. This is a Salesforce-provisioned Product.

- External Product - SaaS is a type of External Product. It’s software that you deliver and support that is not built on the Salesforce Platform and which is not part of the Salesforce ISV Partner Program.

- External Product - Professional Service is a type of External Product. It's a service that you deliver, such as implementation, training, or support plans.

The Product type determines how the Product is provisioned, licensed, priced, and taxed.

## Partner Applications, and External Products and Professional Services

Partner Applications, which are Salesforce packages, and External Products and Professional Services serve different purposes in an Offer. For Partner applications, Salesforce provisions licenses in your customer's Salesforce org by using an automated service and invoices the customer. For External Products and professional services, you deliver, support, and warrant the Product or service directly. Because Salesforce isn't the reseller, the Offer identifies you as the vendor responsible for delivery, performance, and support.

This table compares the supported Product types.

| Product Type                  | Partner Application - Salesforce Package                      | External Product - SaaS                                                        | External Product - Professional Service                                        |
| ----------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Definition                    | A native Salesforce managed package or PSL                    | Partner-provisioned software                                                   | Partner-delivered service                                                      |
| Who provisions or delivers it | Salesforce provisions it automatically into the customer org. | The Partner provisions it directly.                                            | The Partner delivers it directly.                                              |
| Provisioning                  | Provisioning is automatic through the managed-package flow.   | Provisioning is skipped, so the provisioning status on Order lines is N/A.     | Provisioning is skipped, so the provisioning status on Order lines is N/A.     |
| Licensing                     | It attaches PSLs and Partner Product licenses (PPLs).         | It doesn't attach PSLs or PPLs. The Partner licenses and fulfills the Product. | It doesn't attach PSLs or PPLs. The Partner licenses and fulfills the service. |
| Salesforce's role             | Salesforce handles provisioning and billing.                  | Salesforce acts only as the billing agent and doesn't provision the Product.   | Salesforce acts only as the billing agent and doesn't manage the service.      |
| Pricing unit                  | Pricing is based on PSL or package license units.             | The Partner defines a custom unit, and the price is per custom unit            | The Partner defines a custom unit, and the price is per custom unit.           |

Use **External Product - SaaS** and **External Product - Professional Service** when your solution includes offerings that Salesforce can't provision automatically. For example:

- **External Product - SaaS:** Partner-owned or Partner-hosted software that Salesforce doesn't provision, whether you sell it on its own or alongside a Partner Application.

- **External Product - Professional Service:** professional services, implementation and configuration, enablement, certification courses, training, and tiered support plans

To give your customer one consolidated invoice for software and services, combine a Partner Application - Salesforce Package, an External Product - SaaS, and an External Product - Professional Service in a single Offer.

## Pricing Options

You set the pricing for a Product when you create an Offer. For Partner Applications, the pricing is tied to the PSL or package. For External Products, you define a custom unit, such as per project, per learner, per hour, or per named technical account manager. You can describe how the unit works when creating a Product. This description will be visible to the customer in the Offer item when they purchase the Product.

You set the charge type when you create the Product. Each Product uses one of these charge types:

- **Recurring**: The product co-terms with the Offer. It shares the Offer's start and end dates. For each recurring line, you set the quantity, the unit price per month, and optionally, your purchase Order number. Salesforce automatically adds Products with the recurring charge type to renewal Offers.

- **One-time**: Salesforce invoices the customer for the Product up front, as a single payment. The one-time line shares the Offer's start date but can end on its own date within the Offer term. Salesforce doesn't automatically add the one-time line to a renewal Offer. For each one-time line, enter the quantity, the unit price for the full term, and, optionally, a purchase Order number.

Salesforce can charge a marketplace facilitation fee on Partner Applications and External Products, such as SaaS and professional services. Salesforce calculates the fee as a percentage of net revenue (PNR). The percentage is set on the Product’s PPC entry.

**note:** External Products support flat-fee-per-unit pricing only. Usage-based, metered, and time-and-materials pricing aren't supported. Upfront annual billing is the standard billing frequency, and contract lengths are limited to 1–12, 24, or 36 months.

## Tax Treatments

External Product - SaaS and External Product - Professional Service require different tax handling than Partner Application - Salesforce Package. When you create an External Product - SaaS or External Product - Professional Service, you select a tax category from a list that's filtered by Product type. You then attest that your selection matches your offering. Salesforce records your attestation to maintain an audit trail.

The tax categories available to you depend on the Product type that you select. For each category, this section describes what it covers and what it doesn't cover.

### External Product - SaaS

Salesforce shows one category for this Product type.

#### SaaS / Remotely Accessed Software

**This category covers:**

- Remotely accessed, Partner-owned SaaS—standalone deployments as well as deployments managed by Salesforce
- Flat-fee or per-user SaaS subscriptions, Salesforce-package extensions, and cloud-based software access sold as the primary deliverable
- Metered SaaS or software usage units, where the credits are solely for consuming the cloud-based software service

**This category doesn't cover:**

- Downloadable, on-premises, load-and-leave, or tangible-media software
- Telecommunications, SMS, or voice service features
- Open-ended credits that can be redeemed for Products other than SaaS

### External Product - Professional Service

Select one of these five categories.

#### Optional Live Instructor-Led Training

**This category covers:**

- Optional live instructor-led business or professional training—scheduled virtual or in-person classes, workshops, enablement sessions, conferences, seminars, or certification prep with real-time instructor interaction
- Training manuals, handouts, workbooks, or slide decks, only when incidental to the overall training service

**This category doesn't cover:**

- Fully self-paced or pre-recorded training
- Online digital learning assets or digital content subscriptions without live instruction

#### Optional On-Demand / Pre-Recorded Training

**This category covers:**

- Optional web-based, self-paced instruction delivered remotely without live instructor interaction
- Pre-recorded modules, asynchronous certification content, online self-study classes, or other online digital learning assets

**This category doesn't cover:**

- Any part of live, instructor-led training, whether remote or in person.

#### Optional Implementation & Configuration Services

**This category covers:**

- Optional software implementation, configuration, build, or setup services delivered by your company to stand up or extend the Product

- Engagements where software code or configuration can be created, edited, modified, or otherwise altered to meet a specific customer's needs

- Customer-specific customization performed during the implementation or setup engagement

**This category doesn't cover:**

- Mandatory implementation or configuration services required to use the Product, because only optional services are covered
- Purely advisory or consulting work with no creation or modification of software code (select Advisory & Consulting Services instead)
- Post-sale help desk or troubleshooting of existing functionality (select Optional Support & Help Desk Services instead)
- Services performed by an unaffiliated third-party service provider

#### Optional Support & Help Desk Services

**This category covers:**

- Optional post-sale help desk, technical support, and user troubleshooting for existing, already-delivered functionality
- SLA-based customer support (for example, guaranteed response or resolution times) and premium support offerings
- Ongoing managed services—administration, monitoring, optimization, and dedicated account management of the existing solution
- Data-migration support that doesn't create or modify software code

**This category doesn't cover:**

- Any service that creates or modifies software code or configuration (escalations needing re-configuration route to Implementation & Configuration Services)
- Purely advisory, consulting, design, or assessment work (select Optional Advisory & Consulting Services instead)
- Initial implementation, configuration, or build services (select Optional Implementation & Configuration Services)
- Services performed by an unaffiliated third-party service provider

#### Optional Advisory & Consulting Services

**This category covers:**

- Pure professional advisory and consulting—strategy, solution assessments, architecture or design guidance, digital-transformation advisory, and technical expertise
- Optional advisory delivered before, during, or after implementation (for example, planning V1, phase 2, or phase 3, or evaluating new approaches and integrations)
- Recommendations, analysis, and design deliverables that don't include building or changing the software

**This category doesn't cover:**

- Any configuration, implementation, build, or setup work, or any creation or modification of software code (select Implementation & Configuration Services instead)
- Post-sale help desk, troubleshooting, or ongoing support of existing functionality (select Optional Support & Help Desk Services instead)
- Services performed by an unaffiliated third-party service provider
