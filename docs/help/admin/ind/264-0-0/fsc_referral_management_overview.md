---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6bd69de81db957e955e436b97f92d80197388617cabd9a8fb9ab378704fd5d
title: Referral Management Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec97b2106f90c9571885590c532f68bc4b6a58e491b3864b8b2874cb2c1295b5
description: Learn about the key components of Referral Management in Financial Services, such as referral intake configurations and assignment rules. Discover how a referral intake configuration renders dynamic intake form at runtime to guide users through the referral submission process.
products:
  - Financial Services
release: "264"
---
# Referral Management Overview

Learn about the key components of Referral Management in Financial Services, such as referral intake configurations and assignment rules. Discover how a referral intake configuration renders dynamic intake form at runtime to guide users through the referral submission process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Explore how referral intake configurations and assignment rules work together to streamline the way users create, submit, and manage referrals.

## Referral Intake Configurations

A referral intake configuration is a declarative, admin-configured form template that controls how referral information is collected from users. Instead of a rigid, one-size-fits-all form, a referral intake configuration helps an admin design a guided, multi-step experience tailored to your organization's specific referral rules, lines of business, and data requirements. When a user clicks New Referral on a record page, the system dynamically renders the intake form based on the active referral intake configuration available in your org.

A referral intake configuration includes these key elements:

- Steps: A step is the top-level organizational unit of the intake form. Each step represents a distinct stage of the referral submission experience and appears as a separate screen that the user moves through sequentially. For example, Step 1— Referrer Information, Step 2 — Client and Referral Details, Step 3 — Product or Need.
- Sections: Within each step, you can organize related fields into sections. Sections provide a logical grouping of information within a single screen, making the form easier to scan and complete the details. For example, within the Client and Referral Details step, you may have a Client Information section capturing the referred person's name and contact information, and a separate Referral Context section, capturing the nature of the financial need and the referring relationship.
- Conditional Sections: Conditional sections, also called progressive disclosure use conditional logic to show or hide entire sections based on a user's real-time input within the form. This keeps the form clean and relevant. Users only see fields that apply to their specific scenario.
- Fields: They are the individual data-capture elements within a section. Admins select which object fields to include, ensuring that only relevant information is requested, keeping forms lean and reducing user errors. The intake configuration requires you to add at least one field before it can be activated. For example, the Product or Need section might include fields, such as Referral Type (picklist), Product of Interest, Estimated Value, and Priority.

## How It All Works Together: An End-to-End Example

Consider a wealth management firm with two lines of business: Retail Banking and Private Wealth. Rather than forcing both teams to use the same generic form, an admin can create two separate referral intake configurations, one for each line of business in an org.

Here's an example referral intake configuration for the Retail Banking line of business:

- Step 1 — Referrer Info: Section with fields for Referring Employee, Branch, and Date of Interaction.
- Step 2 — Client Details: Section with fields for Client Name, Existing Account lookup, and Contact Number.
- Step 3 — Financial Need: Section with Referral Type and a conditional section, Loan Details that appears only when Personal Loan is selected.

Here's an example referral intake configuration for the Private Wealth line of business:

- Step 1 — Referrer Info: Section with fields for Referring Employee, Branch, Date of Interaction, and Relationship Manager.
- Step 2 — Client and Household: Includes a Household lookup and Estimated Net Worth field.
- Step 3 — Investment Need: Includes Asset Class of Interest, Investment Horizon, and a conditional section, Existing Portfolio that appears only for existing wealth clients.

## Dynamic Rendering at Runtime

Dynamic Referral Creation Form is an org preference that controls how the referral creation experience is launched for end users. When this setting is turned on, it overrides the default New Referral button behavior on record pages and replaces it with the dynamic referral intake form experience configured through your referral intake configuration.

## Referral Assignment Rules

Assignment rules are declarative routing rules that automatically connect a submitted referral to the right specialist based on the client's specific financial need without any custom code. Each assignment rule consists of one or more rule entries that define matching criteria, such as referral type, product of interest, geography, or line of business. When a referral is submitted, the assignment engine evaluates all active rule entries in a specified sort order and assigns the referral to the first matching entry, then stops evaluating. This sequential evaluation ensures predictable, consistent routing across your organization.

To activate automatic routing, enable the Route Referrals Using Assignment Rules org preference from the setup page. When this preference is turned on, the assignment engine evaluates your active assignment rules every time a referral is submitted and automatically routes it to the matching user. If this pref is turned off, referrals are assigned to the record owner by default.

Consider a regional bank with three specialist teams, Mortgage, Private Wealth, and Business Banking. An admin sets up three assignment rule entries in the following sort order:

- Rule 1: If the referral product is Home Loan, then assign the referral to a mortgage specialist.
- Rule 2: If Referral Product is Investment Advisory and Estimated Net Worth is greater than $1,000,000, then assign the referral to a high net worth wealth advisor.
- Rule 3: If Referral Product is Business Loan and Business Revenue greater than $500,000, then assign the referral to a business banking specialist.

When a branch banker submits a referral for a client interested in a home loan, the engine evaluates Rule 1 first, finds a match, and immediately routes the referral to a Mortgage Specialist without evaluating Rules 2 or 3. This ensures the right specialist receives the referral instantly, every time, without any manual intervention.