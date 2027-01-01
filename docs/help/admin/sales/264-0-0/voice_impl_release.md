---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11599ff0ff89ac7805799e1102912af3e5f5e3980c2d77a1c9cf76587f007a5b
title: Release a Dialer Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/voice_impl_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.voice_impl_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d86b6ed8a41f9065b09ab8aff33bcc3b00b1066ad2d52473d42e742a83811c3
description: Release a number from the Number Management page in Setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Release a Dialer Number

Release a number from the Number Management page in Setup.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171935e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171935e78 ">To enable Dialer features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171935e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Sales Dialer is scheduled for retirement. No new features or enhancements are being added to Sales Dialer. Information regarding formal end-of-life for features is posted on [Salesforce Active Product & Feature Retirements](https://help.salesforce.com/s/articleView?id=000381744&type=1&language=en_US).

To use telephony features directly in Salesforce, we recommend that you modernize your experience by moving to Salesforce Voice. Salesforce Voice offers many of the telephony features that you love and more. See [Get to Know Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_getting_to_know.htm&language=en_US).

Once you release a number, it can’t be recovered. You can still access calling data, but you can’t make calls with the number. Admins can release, at most, a single number for each user each month.

Reassigning a number to another user is not yet supported.

Released custom numbers can continue to be used if they’re still available.

1. From Setup, enter Number Management in the Quick Find box, then select **Number Management**.
2. Click ![action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/dropdown.png) next to a number.
3. Click **Release**.