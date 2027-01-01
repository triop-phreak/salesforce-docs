---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d7b064f47fa1c6e28d298d999f9988582327aef6fdcdd2fdc81a642bf7d9daa
title: Enable Local Presence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/voice_enable_local_presence.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.voice_enable_local_presence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64df7c50cf955848f7aacf609f419b053fd0f164ea53bdc808ba0ef5b4a9850c
description: Show local numbers when calling customers with Sales Dialer. Enable the feature from the Local Presence page in Setup. Dialer users can then select Local Presence under their personal settings.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Local Presence

Show local numbers when calling customers with Sales Dialer. Enable the feature from the Local Presence page in Setup. Dialer users can then select Local Presence under their personal settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available with Sales Cloud and Service Cloud in: <strong>Essentials</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
                Editions
              </p>
              <p style="margin-bottom:0;">Sales Dialer is available for an additional cost as an add-on
                license.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180748e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180748e78 ">To enable Dialer features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180748e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Sales Dialer is scheduled for retirement. No new features or enhancements are being added to Sales Dialer. Information regarding formal end-of-life for features is posted on [Salesforce Active Product & Feature Retirements](https://help.salesforce.com/s/articleView?id=000381744&type=1&language=en_US).

To use telephony features directly in Salesforce, we recommend that you modernize your experience by moving to Salesforce Voice. Salesforce Voice offers many of the telephony features that you love and more. See [Get to Know Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_getting_to_know.htm&language=en_US).

Users need both Dialer Inbound and Dialer Outbound licenses to use Local Presence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Local Presence is for use only by customers in the US, and is intended to be used to dial only US numbers.

1. From Setup, enter Local Presence in the Quick Find box, then select **Local Presence**.
2. Enable Local Presence.
3. Enter a default callback number so returned calls always reach your organization, even if the initial caller is no longer with your organization.

To use Local Presence, users must select it as the number that appears for outgoing calls from their personal settings. The option is available from the **Dialer Settings** page in Personal Setup or My Settings.