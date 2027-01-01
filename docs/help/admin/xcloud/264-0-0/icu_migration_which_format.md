---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32188e2792c701bac61bfca424e651f4f8357f96e70af30c1d431fda46d453f
title: Determine Whether Your Org Uses ICU or JDK Locale Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/icu_migration_which_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_which_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 808756b7cbdeca734244c3692bc111729cef28304d2c913c10c15a1bb50c80e8
description: To prepare for the move to the International Components for Unicode (ICU) library from Oracle’s Java Development Kit (JDK) library, determine whether ICU is enabled in your org, or whether you’re using the JDK locale format. ICU is the new standard and enabled through a release update.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Determine Whether Your Org Uses ICU or JDK Locale Formats

To prepare for the move to the International Components for Unicode (ICU) library from Oracle’s Java Development Kit (JDK) library, determine whether ICU is enabled in your org, or whether you’re using the JDK locale format. ICU is the new standard and enabled through a release update.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77453e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e57 ">To view release updates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e57 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e57 ">To enable or disable release updates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e57 ">
              <p>Manage Release Updates</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Orgs created in Winter ’20 or later have ICU locale formats enabled by default.

To determine whether your org is using ICU locale formats, navigate to Setup and enter Company Information in the Quick Find box. Then locate the **Locale Formats** field.

Next Steps:

- If your org is using JDK locale formats, we recommend that you test and adopt the ICU locale formats.
- If the **Enable ICU formats for en\_CA locale** checkbox isn't selected, we recommend that you enable it.
- If your org is using ICU locale formats and the **Enable ICU formats for en\_CA locale** checkbox is selected, your org is using the latest standard. No further action is required.

## Review Setup Audit Trail

Setup Audit Trail tracks the recent setup changes that you and other admins make. For orgs created before Winter '20, you can review changes related to ICU locale enablement in Setup Audit Trail.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Changes Visible in Setup Audit Trail">
        <caption>Changes Visible in Setup Audit Trail</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77453e151">If ICU Locales are enabled by...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77453e154">User column displays</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77453e157">Action column displays</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If ICU Locales are enabled by..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e151 ">Admin</td>

            <td data-label="User column displays" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e154 ">Admin's Username</td>

            <td data-label="Action column displays" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e157 ">
              <p><samp class="parmname">ICULocaleDateFormatEnabledOffOn has
                  changed</samp></p>
              <p>and</p>
              <p style="margin-bottom:0;"><samp class="parmname">canadaICUFormatEnabledOffOn has
                  changed</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If ICU Locales are enabled by..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e151 ">Salesforce</td>

            <td data-label="User column displays" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e154 ">Automated Process</td>

            <td data-label="Action column displays" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e157 ">
              <p><samp class="parmname">ICULocaleDateFormatEnabledOffOn has changed</samp></p>
              <p>and</p>
              <p style="margin-bottom:0;"><samp class="parmname">canadaICUFormatEnabledOffOn has changed</samp></p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Orgs created after Winter '20 have ICU locale formats enabled by default, and no information is listed in Setup Audit Trail.

#### See Also

- [Adopt the ICU Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_how.htm&release=264.0.0&type=5 "The ICU locale format release update is available for all orgs. Review the high-level process to successfully migrate to the new International Components for Unicode (ICU) locale formats. Some of the formats differ from the ones provided by Oracle’s Java Development Kit (JDK). Understand how to determine the impact of changes on your org, and learn about the updates required to support the new formats.")