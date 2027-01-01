---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ee572442fce3079a7032855b92408919c6efdf148693e7cf6813d6e219716b
title: Advocate Data Export from B2C Commerce to Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_export_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_export_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fd6df0542b0eac9aac82cc355223b9f6a0ab45dc07f372514d1876b61e2e567
description: If any issues occur while syncing advocate data from the B2C Commerce site to Referral Marketing, run the Referral Marketing Enrollment Fallback Sync job to get the unsynced advocate data. The job gets details of the advocates who joined or left the referral program but whose Loyalty Program Member records haven't been synced in Referral Marketing or on your site.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Advocate Data Export from B2C Commerce to Referral Marketing

If any issues occur while syncing advocate data from the B2C Commerce site to Referral Marketing, run the Referral Marketing Enrollment Fallback Sync job to get the unsynced advocate data. The job gets details of the advocates who joined or left the referral program but whose Loyalty Program Member records haven't been synced in Referral Marketing or on your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

After running the job, a .csv file is exported with the unsynced advocate details. The job uses [Bulk API 2.0](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm) to automatically import the advocate details into the Loyalty Program Member object in your Salesforce org.