---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aedb16c3b3f35014b9505e228f4a88c33cf783b8a200d1711dbfeb4a0e94ffe
title: Set Up Lead Conversion and Referral Management for Person Accounts in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lead_conversion_and_referral_management_for_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lead_conversion_and_referral_management_for_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2ddc281e743475d7006f7f1a700b25efc79d1d0f7a1a6df4beef62ac61e533f
description: iTo support conversion to person accounts, remove the Company field from your Lead and Referral page layouts.
products:
  - Financial Services
release: "264"
---
# Set Up Lead Conversion and Referral Management for Person Accounts in Financial Services Cloud

iTo support conversion to person accounts, remove the Company field from your Lead and Referral page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37996e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37996e72 ">To manage, create, edit, and delete custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37996e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in the Quick Find box, enter Custom Settings, then select **Custom Settings**.
2. Click **Manage** next to **B2C Lead Company Name Config**.
3. Click **Edit** next to **System Administrator**. Deselect **Override Company Name** .
4. Save your changes.
5. Repeat these steps for all profiles configured in this custom setting.