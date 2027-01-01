---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15277dd363dfc6c9fa9a589cb5d8c3ad4f85259abf1491a8c79487ef5d9c4446
title: Enable Person Accounts for Use in Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_enable_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52a35f6901c514f6c6ce4b4fadad97284cb457c8c99397c8f8a71f64f4b7924c
description: Enable person accounts so that you can use them to represent patients and members in your Life Sciences Cloud org.
products:
  - Life Sciences
release: "264"
---
# Enable Person Accounts for Use in Life Sciences Cloud

Enable person accounts so that you can use them to represent patients and members in your Life Sciences Cloud org.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After Person Accounts is enabled, it cannot be disabled. We recommend that you create a sandbox to preview how person accounts affect your Salesforce org.

1. From Setup, use the Quick Find box to search for and select **Person Accounts**.
2. Go through the steps listed on the Person Accounts page.
    1. Acknowledge the impact of enabling person accounts in the org.
    2. Verify the Account object has at least one record type such as a Business record type. If it doesn't, you can open another tab to set up a record type.
    3. Verify user profiles that have read permission on accounts have read permission on contacts.
    4. Verify the organization-wide default sharing is set so that either Contact is **Controlled by Parent** or both Account and Contact are **Private**.
3. Click **Check Readiness** to ensure you’ve completed all the prerequisites to enable person accounts in your org.
4. Click **Enable Person Accounts**. Click **Enable** when you see the warning message.
    
    After Person Accounts is enabled, the Person Account and the Account Contact Relationship objects become visible in Setup > Object Manager in your org. In the Person Account object, a person account record type and person account page layout are created automatically.
5. From Setup, find and select **Profiles**, and then assign the Person Account record type to each user profile.
    1. In the Record Type Settings for each profile, find and edit the Accounts object.
    2. Move the Person Account record type from Available Record Types to Selected Record Types.
    3. Select Person Account or Business as the default record type for the user profile.
    4. In the Business Account and Person Account Default Record Types section, verify the Person Account Default Record Type dropdown has Person Account selected, and then verify the Business Account Default Record Type dropdown has Business or a value other than --Master-- selected.
    5. Save your changes.