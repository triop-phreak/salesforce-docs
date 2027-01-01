---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8293f5bc54fd130f110ed84127f93adefaea4ebaa859e8b26ee6bc5b89351efe
title: Limitations of Referral Marketing's Integration with B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64a99ebc4a8544b7c781f3d4fe09e53001a97068211bda494f204ae15f1483d5
description: The sample implementation of integrating Referral Marketing with B2C Commerce has some limitations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Limitations of Referral Marketing's Integration with B2C Commerce

The sample implementation of integrating Referral Marketing with B2C Commerce has some limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Integration Limitations

On the B2C Commerce site, members can:

- Enroll into only one referral promotion
- Redeem only Fixed Value type vouchers
- View but not enroll into promotions that require enrollment
- Redeem only up to five vouchers for an order
- Add up to 75 items in an order

## Why Are Visitors Finding It Difficult to Create an Account on the Site?

Ensure that site admins have set up the [password](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_authentication.htm&language=en_US), phone number, and email ID policies for your site.

## Why Does Member Enrollment Fail in the B2C Commerce Site Sandbox?

This happens when the system is inactive for a while. The system can be made active by calling one of the site APIs. This issue doesn’t impact production orgs.

## Why Doesn't Members' Activities Page List Their Activities?

This happens when the required journal subtypes aren't associated with the members' Transaction Journal records in your Salesforce org. Associate all of your members' new and existing Transaction Journals with the applicable journal subtypes. For example, the transaction journal that's created when a customer joins the referral program must be associated with the Enrollment journal subtype.

## Do the API Calls Made by the Integration Count as Part of the Org's Daily Allocation?

Yes. The API calls made by the integration count as part of your org's 24-hour period API allocation.

## Do I Receive Emails if a Batch Management Job’s Run or a Data Processing Engine Definition’s Run Fails?

To track the status of your Batch Management job and Data Processing Engine definition runs, use Monitor Workflow Services in Setup. Monitor Workflow Services allows you to check the details of each run of a Batch Management job or Data Processing Engine definition.