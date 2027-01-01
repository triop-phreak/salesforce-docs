---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbb58f06574f1b079a474a6a1f1f119f8b1c8a2ed45bab7abf424c5eadfda993
title: Enable Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_person_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70e74a66054ac7dc9f8af1be6de3da89a2f5b5fe4adfebbb383233007495d499
description: Person accounts store information about individual people by combining certain account and contact fields into one record.
products:
  - Sales Cloud
release: "264"
---
# Enable Person Accounts

Person accounts store information about individual people by combining certain account and contact fields into one record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Business accounts available in: both Salesforce Classic and Lightning
                Experience</p>
              <p style="margin-bottom:0;">Business accounts available in: <strong>All</strong> Editions</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Person accounts available in: Both Salesforce Classic and Lightning
                Experience</p>
              <p style="margin-bottom:0;">Person accounts available in <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11370e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11370e82 ">To enable person accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11370e82 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Profiles</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important After Person Accounts is enabled, it can’t be disabled. We recommend that you create a sandbox to preview how Person Accounts affect your Salesforce org.

1. From Setup, enter Person Accounts in the Quick Find box, and then select **Person Accounts**.
2. Go through the steps listed on the Setup page.
3. Turn on Person Accounts.
4. After Person Accounts is enabled, a Person Account object with a corresponding person account record type is created. You can create additional record types on Person Account as needed.
5. Assign the person account record type to user profiles.
6. To allow users to associate person accounts and contacts to other person accounts and contacts in a reporting structure, turn on the Reports To field and add it to your page layouts.

#### See Also

- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&release=264.0.0&type=5 "By default, Salesforce accounts are business accounts. Business accounts store information about companies or other entities. Person accounts extend the standard business-to-business account functionality by allowing you to store information about individual consumers. Person accounts combine certain account fields and contact fields into one record. You can use both business accounts and person accounts in the same org.")
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)
- [Assign Record Types](https://help.salesforce.com/s/articleView?id=platform.permissions_record_type_access.htm&type=5&language=en_US)