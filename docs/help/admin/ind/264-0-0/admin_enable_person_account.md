---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec93962a4a34f89d75c9d961a47f71ed27dcb94ee2abe1361cdcef5ad639662
title: Turn on Person Accounts in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enable_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enable_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a451595d18f4f83329498e39d85d87318f77b1a39953bfd663907d8b6d8d182b
description: After you enable Person Accounts in your org, and if you’ve installed the Health Cloud managed package, update the Use Person Accounts custom setting so that you can use person accounts to represent patients and members in Health Cloud. Then assign the Person Account record type to user profiles to fully enable person accounts.
products:
  - Health
release: "264"
---
# Turn on Person Accounts in Health Cloud

After you enable Person Accounts in your org, and if you’ve installed the Health Cloud managed package, update the Use Person Accounts custom setting so that you can use person accounts to represent patients and members in Health Cloud. Then assign the Person Account record type to user profiles to fully enable person accounts.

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

Note Enable Person Accounts in your org before updating this setting.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. In the list of custom settings, click Manage next to the Use Person Account custom settings.
3. Click **Edit** next to Use Person Account.
4. Select **Enable**.
5. Save your changes.
6. From Setup, find and select **Profiles**, and then assign the Person Account record type to each user profile.
    1. In the Record Type Settings for each profile, find and edit the Accounts entity.
    2. Move the Person Account record type from Available Record Types to Selected Record Types.
    3. In the Business Account and Person Account Default Record Types section, verify the Person Account Default Record Type dropdown has Person Account selected, and then verify the Business Account Default Record Type dropdown has a value other than --Master-- selected.

#### See Also

- [Assign Record Types and Page Layouts](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US)