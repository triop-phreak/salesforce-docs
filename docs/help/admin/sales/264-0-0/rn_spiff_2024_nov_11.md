---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b8e4f29235e554a4e2b53493a770162b097249c22365d9aeea3c9aaa9cbb004
title: Salesforce Spiff Release Notes for November 11, 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2024_nov_11.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2024_nov_11.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5b8122d661c821578a8b027fd7367eddc637f953409c3db49561de81e08f415
description: Secure your Salesforce Spiff environment with additional authentication requirements, and automate Spiff plan assignments with more confidence.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for November 11, 2024

Secure your Salesforce Spiff environment with additional authentication requirements, and automate Spiff plan assignments with more confidence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Enhance Security for Your Salesforce Spiff Environment with Multi-Factor Authentication

Build your culture of trust, for your company and customers, by adding another layer of protection for users who log in to Spiff. Multi-factor authentication (MFA) reduces the risk of unauthorized access to systems by requiring users to provide two or more verification factors, such as a password and mobile device with an authenticator app.

**How:** Turn on MFA from your Spiff settings.

The only supported secondary authentication factor is an authenticator app. Spiff doesn't support MFA with the mobile app.

MFA isn't available if your company uses single sign-on (SSO) authentication.

See [Set Up Multi-Factor Authentication for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_mfa.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) reduces the risk of unauthorized access to systems by requiring users to provide two or more verification factors, such as a password and mobile device with an authenticator app. MFA is optional in Salesforce Spiff and isn't available if your company uses single sign-on (SSO) authentication.").

## Automate Plan Assignments More Efficiently

Scale plans to more reps with a more sophisticated solution for automated plan assignment. Developers can reference a new planID field, a read-only unique ID that doesn't change on the Plan Assignment object. Previously, developers referenced a Plan\_Name field, which an admin could change in Designer and break automation that depended on it.

**How:** To find the plan ID, go to Designer and click a plan. In the right panel, under the Settings tab, copy the Plan ID.