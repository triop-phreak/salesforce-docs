---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b685c516f8ada89e89b4bfc80f82d0188e2c713201cd6d1e2d874a61e3e732c8
title: Enable Person Accounts for Use in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_enable_person_account_in_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_person_account_in_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 882f4a8ef986e665b16c7d7008a261b58ad8ffc89812b60e126d6306b4c1b967
description: Enable person accounts so that you can use them to represent patients, members, and providers in your Health Cloud org.
products:
  - Health
release: "264"
---
# Enable Person Accounts for Use in Health Cloud

Enable person accounts so that you can use them to represent patients, members, and providers in your Health Cloud org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note After Person Accounts is enabled, it can’t be disabled. We recommend that you create a sandbox to preview how person accounts affect your Salesforce org.

1. From Setup, in the Quick Find box, enter Person Accounts, and then select **Person Accounts**.
2. Go through the steps listed on the Person Accounts page.
    
    - Acknowledge the org impacts of enabling person accounts.
    - Make sure the Account object has at least one record type such as a Business record type.
    - Make sure user profiles that have read permission on accounts have read permission on contacts.
    - The organization-wide default sharing is set so that either Contact is **Controlled by Parent** or both Account and Contact are **Private**.
3. Click **Check Readiness** to ensure you’ve completed all the prerequisites to enable person accounts in your org.
4. Click **Enable Person Accounts**. Click **Enable** when you see the warning message.
    
    After Person Accounts is enabled, the Person Account and the Account Contact Relationship objects become visible in Setup > Object Manager in your org. In the Person Account object, a person account record type and person account page layout are created automatically.
5. From Setup, find and select **Profiles**, and then assign the Person Account record type to each user profile.
    1. In the Record Type Settings for each profile, find and edit the Accounts entity.
    2. Move the Person Account record type from Available Record Types to Selected Record Types.
    3. In the Business Account and Person Account Default Record Types section, verify the Person Account Default Record Type dropdown has Person Account selected, and then verify the Business Account Default Record Type dropdown has a value other than --Master-- selected.