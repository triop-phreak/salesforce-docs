---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b13660071ed2bd70d725ed51a0de5d3f8b732ac8d9cdf2e9204832ba7c486b34
title: Configure Sharing Settings for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dbb19453d6bcaa3c88263d93adc2dbef7b4ad734925f6db5e58f270a736c322
description: Configure object-level sharing settings so internal and external (Experience Cloud) users can access the records required by the business deposit account intake flow. Set the following entities to read access for both internal and external users.
products:
  - Financial Services
release: "264"
---
# Configure Sharing Settings for Business Deposit Account Intake

Configure object-level sharing settings so internal and external (Experience Cloud) users can access the records required by the business deposit account intake flow. Set the following entities to read access for both internal and external users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This sharing-settings step is specific to the business flow, where Compliant Data Sharing controls access to party and product records across internal bankers and external portal users.

Set the entities to Read access for both internal and external users:

  
| Entity | Internal | External |
| --- | --- | --- |
| Attribute Category | Read | Read |
| Attribute Category Attribute | Read | Read |
| Attribute Definition | Read | Read |
| Attribute Picklist | Read | Read |
| Authorization Form | Read | Read |
| Authorization Form Consent | Read | Read |
| Authorization Form Data Use | Read | Read |
| Catalog | Read | Read |
| Data Use Purpose | Read | Read |
| Index Rate | Read | Read |
| Omni Data Transformation | Read | Read |
| Omni DataPack | Read | Read |
| Omni Process | Read | Read |
| Omni Process Transient Data | Read | Read |
| Omni UI Card | Read | Read |
| Product | Read | Read |
| Product Attribute Definition | Read | Read |
| Product Classification | Read | Read |
| Product Classification Attribute | Read | Read |
| Product Component Group | Read | Read |
| Product Component Group Override | Read | Read |
| Product Disqualification | Read | Read |
| Product Fee | Read | Read |
| Product List Rate | Read | Read |
| Product Qualification | Read | Read |
| Product Related Component Override | Read | Read |
| Assessment Question | Read | Read |