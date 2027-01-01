---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2628ccdee7c4e542db3f24c1b6f648a219e5dd088ee2e0fe75ab8f40f0a3c0de
title: Turn On Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enable_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 082b2462950a655a87310b63065010d7882325e0b63b3fd97eafbc0c3f4abaaa
description: Set up person accounts to represent individual students, staff, applicants, alumni, and other users in Education Cloud.
products:
  - Education
release: "264"
---
# Turn On Person Accounts

Set up person accounts to represent individual students, staff, applicants, alumni, and other users in Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To enable person accounts: | Education Cloud Full Access |

In Education Cloud, data about individual people, such as students, faculty, alumni, and external contacts, is stored in the Account object as Person Accounts. Person Accounts combine account and contact information into a single record. See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important When you enable Person Accounts, create these record types for the Account object: Business Account, Secondary School, and College. See [Create Record Types](https://help.salesforce.com/s/articleview?id=platform.creating_record_types.htm&type=5).