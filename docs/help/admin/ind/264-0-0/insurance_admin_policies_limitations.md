---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 832b7504850a1aec73dc3eda1d3662f17023ff3ca3effc932a7f2f48fd058606
title: Considerations and Limitations for Insurance Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_policies_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_policies_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 358988aea99c0891006348d95bb78c1e7966bfccab82bef5eabb56ed48e73aac
description: Review key limitations and usage considerations across core insurance features.
products:
  - Insurance
release: "264"
---
# Considerations and Limitations for Insurance Features

Review key limitations and usage considerations across core insurance features.

## Insurance Policy Administration

- Policy Administration supports both single-root and multi-root lifecycle operations, including issuance, endorsement, renewal, and bulk renewal.
- The rating API always calculates the standard premium and standard tax amount on an annual basis, considering 365 days in a typical year and 366 days in a leap year.
- You can't perform operations on canceled policies beyond the cancellation date.
- You can't configure or customize the columns in the Policy Lightning Web Component to view policy details, but you can configure and customize the fields in the side panel.
- The Status field population logic isn't supported out of the box, but it’s supported through additional fields.
- You can pass additional fields (both standard and custom) as parameters and populate them in Insurance Policy, Insurance Policy Asset, Insurance Policy Coverage, and Insurance Policy Participant sObjects, but only through Insurance Policy Admin APIs and invocable actions.
- Address and Geolocation data types aren't supported as additional fields.
- All business logic considers only the date, compared to date + time in the package.
- A policy in a different currency than the quote isn't supported.
- There’s a limit of 1,000 quote line items, and a hard limit of 10,000 records per quote including necessary records such as attributes, relationship records, tax, and clauses.

## Quotes

- Different quote line items in different currencies aren't supported.
- A Quote Bundle can include up to 200 lines, including the root product. (This limit is planned to be increased in upcoming releases.)
- Additional standard and custom fields can be passed as parameters and populated in the Quote and Quote Line Item sObjects exclusively through the Insurance Quoting API.
- Customers can create a quote without an opportunity by selecting a value in the Account For Quote field. To enable this feature, select Create Quotes Without a Related Opportunity in Quote Settings in Setup.
- A Quote record can include a maximum of 1,000 quote line items and up to 8,000 quote line item attributes.

## General

Prioritize the use of pre-built Lightning Base Components to benefit from consistency, efficiency, performance, and security. Develop custom LWC components only when a unique requirement cannot be met by existing platform features.