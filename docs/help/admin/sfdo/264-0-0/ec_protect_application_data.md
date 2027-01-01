---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d5f270a18a27d6ca287a55e0029c3c11078de50ed96ebf748712bb2d1ddf481
title: Protect Application Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_protect_application_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_protect_application_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be1d71cb50239994e62800ba9a3ca6e573000ec10cd4048d6f9091803c47009a
description: Use multiple strategies to make sure that data is safe from unwanted access.
products:
  - Education
release: "264"
---
# Protect Application Data

Use multiple strategies to make sure that data is safe from unwanted access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

In the application process, you collect data from the applicant across multiple objects. By default, the Salesforce record creator is the owner. To protect access to data after it's created, consider implementing one or more of these security measures to protect applicant and application data.

 
| Security Measure | What Can I Do? |
| --- | --- |
| Object-Level Security | Use permission sets to protect objects that you don't want Experience Cloud users to access. |
| Field-Level Security | Prevent users from seeing or editing specific fields on an object. For example, it's reasonable for the applicant to have read access to the Amount Paid field on the individual application record so that they can see the amount collected. However, to protect against the accidental or fraudulent changing of values, don't give permission to edit Amount Paid. |
| Record-Level Security | Grant access to only specific records to Experience Cloud users. |
| Ownership Transfer | Transfer the ownership of specific records, such as an individual application record, from the creator to the appropriate parties. |
| Sharing Sets | Use sharing sets for Experience Cloud users to have access to the appropriate records. |

See [Manage Data Access](https://help.salesforce.com/s/articleview?id=platform.security_data_access_mgmt.htm&type=5).