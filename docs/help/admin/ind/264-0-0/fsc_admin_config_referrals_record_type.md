---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a2cd44c49b3ba929f6b236decf24f5244dbb0285c043ce4a99d4ad7d421279c
title: Create and Configure Custom Record Types for Referrals (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_referrals_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_referrals_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c0424f2fd899ab13f8163e142ab673a9506ca19758526ec362fc713102e4b3
description: First create a custom record type on leads, based on the referral record type. Configure the record type mapping for the custom referral record type, then assign the record type to the user profiles that need them.
products:
  - Financial Services
release: "264"
---
# Create and Configure Custom Record Types for Referrals (Managed Package)

First create a custom record type on leads, based on the referral record type. Configure the record type mapping for the custom referral record type, then assign the record type to the user profiles that need them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, open Object Manager and locate Lead.
2. Open **Record Types** and click **New**.
3. In Existing Record Type, select **Referral**. Give the record type a label and add a description. In Lead Process select **Lead Process** and set the record type as active. Also, select the profiles to which the record type is available.
4. Save your changes.
5. From Setup, enter metadata in Quick Find, then select **Custom Metadata Types**.
6. Click **Referral Record Type Mapper** and **Manage Referral Record Type Mappers**.
7. Click **New**.
8. Complete the following information for the record type mapper:
    1. Enter a label.
    2. Don’t change the automatically set name.
    3. Enter the API name of the Referral Record Type you added in step 3.
    4. Enter your org's namespace.
9. Save your changes.

The custom record type is now available to users with the assigned profiles when a lead or referral is created.