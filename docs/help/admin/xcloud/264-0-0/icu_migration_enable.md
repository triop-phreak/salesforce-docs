---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f9286fc858b82b435f32b880ff2a19618d66810be0af1eaa8d23650ff85fbc1
title: Enable the ICU Locale Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/icu_migration_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a346075041f8be3cd88123cb301c66f533834382a619d1fa31a9d22d91c611a
description: International Components for Unicode (ICU) locale formats are available as a release update. To test the International Components for Unicode (ICU) locale formats before they’re enforced for your organization, enable a test run in the Enable ICU Locale Formats release update. Then enable the formats for the English (Canada) locale.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enable the ICU Locale Formats

International Components for Unicode (ICU) locale formats are available as a release update. To test the International Components for Unicode (ICU) locale formats before they’re enforced for your organization, enable a test run in the Enable ICU Locale Formats release update. Then enable the formats for the English (Canada) locale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108342e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108342e57 ">To view release updates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108342e57 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108342e57 ">To enable or disable release updates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108342e57 ">
              <p>Manage Release Updates</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

The [Enable ICU Locale Formats](https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_globalization_enable_icu_locale_formats_release_update.htm&release=252&type=5&language=en_US) release update is available for all Salesforce orgs. Orgs whose Apex Classes, Apex Triggers, and Visualforce Pages are using API version 44 or earlier may encounter issues.

Salesforce orgs created in Winter ’20 or later have ICU locale formats enabled by default. Orgs that haven’t already switched to ICU locale formats are encouraged to manually update.

To get the release update date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

When you enable the ICU locale formats, the appearance and behavior related to dates, times, and currencies can change. For this reason, we recommend that you test in a sandbox before activating the new formats in production.

1. Enable the formats for testing.
    
    1. From Setup, in the Quick Find Box, enter Release Updates, and then select **Release Updates**.
    2. For the Enable ICU Locale Formats release update, click **Get Started**.
    3. In the “Understand and minimize the impact of these changes with our step-by-step guide” section, click **Enable Test Run**.
        
        ![A portion of the release update screen with a circle around the button labeled, Enable Test Run.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_icu_ru_enable_testing.png)
    
    After you click **Enable Test Run**, the same section includes the text, “This update is now enabled for testing.” Your org is using ICU formats.
2. Activate the ICU formats for the English (Canada) \[en\_CA\] locale.
    1. In the Quick Find box, enter User Interface, and then select **User Interface**.
    2. Select **Enable ICU formats for en\_CA locale**, and save your changes.

#### See Also

- [Adopt the ICU Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_how.htm&release=264.0.0&type=5 "The ICU locale format release update is available for all orgs. Review the high-level process to successfully migrate to the new International Components for Unicode (ICU) locale formats. Some of the formats differ from the ones provided by Oracle’s Java Development Kit (JDK). Understand how to determine the impact of changes on your org, and learn about the updates required to support the new formats.")
- [ICU Locale Format Migration Tests](https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_test_changes.htm&release=264.0.0&type=5 "To avoid unexpected behavior after you migrate from Oracle’s Java Development Kit (JDK) locale formats to International Components for Unicode (ICU) locale formats, test the ICU locales. When you migrate from JDK to ICU, the formats for some locales change. Use functional tests to verify existing functionality, and confirm that these formats appear correctly for each affected locale used in your org. Also, verify that integration with third parties works as expected, and test your installed packages with the new formats.")