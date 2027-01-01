---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 330e730f2d1c12c42b181e1e14bea13ed718041e2135932b990dc8122e5b150c
title: API Versions for Apex Classes, Apex Triggers, and Visualforce Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_locales_update_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_update_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d0cd2534211c088dcf5ab6eaf40129cb7e6ada14b453394a24e8622b495b65b
description: The International Components for Unicode (ICU) locale formats are available with API version 45.0 and later. To use the ICU locale formats in your customizations, all Apex classes, Apex triggers, and Visualforce pages must use API version 45.0 or higher..
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# API Versions for Apex Classes, Apex Triggers, and Visualforce Pages

The International Components for Unicode (ICU) locale formats are available with API version 45.0 and later. To use the ICU locale formats in your customizations, all Apex classes, Apex triggers, and Visualforce pages must use API version 45.0 or higher..

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35999e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">To define, edit, delete, set security, and set version settings for Apex
            classes:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">Author Apex</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">To run Apex tests:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">To view Apex triggers:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">To edit Apex triggers:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35999e58 ">Author Apex</td>

        </tr>
      </tbody>
    </table>

Salesforce added the ICU locale formats in Spring ’19, which corresponded to API version 45.0. When the ICU locale formats are enabled, all Salesforce delivered functionality uses the ICU formats. However, Apex classes, Apex triggers, and Visualforce pages only use the ICU locale formats when ICU is enabled, and the API version of the Apex or Visualforce page is 45.0 or later.

Custom code and components that use API version 44.0 or earlier can’t reference the ICU locale formats because they don’t exist in that API version. In that case, the custom code and components return the JDK locale formats, even if ICU locales are enabled in the org.

Each Visualforce page, Apex class, and Apex trigger has an API version. The initial API version is always the API version of your Salesforce org when the component is created.

A new API version is available with each Salesforce release. However, Salesforce doesn’t update the API version of your Apex classes, Apex triggers, and Visualforce pages because we can’t test them for any potential issues. Ideally, you update the API version for your components and validate the code with each release, but sometimes that doesn’t happen. Therefore, for example, it’s possible for an Apex class to use API version 41.0 in an org on API version 63.0.

Salesforce Partners and independent software vendors (ISV) also use Apex classes, Apex triggers, and Visualforce pages to deliver functionality within their packages. ISVs are responsible for updating the API versions of their package components.

## Example Scenario and Potential Errors

What’s the expected impact for an org has ICU locale formats enabled, and Apex Classes, Apex Triggers and Visualforce Pages that don’t meet the minimum required API version 45.0?

Let's look at Spanish (United States) \[es\_US\] locale as an example. The JDK and ICU short date formats differ in the order that the month and day are listed.

- JDK short date format for es\_US: MM/dd/yyyy (example: 2/11/2021)
- ICU short date format for es\_US: dd/MM/yyyy (example: 11/2/2021)

For an org with ICU locale formats enabled, all standard and custom UI components regardless of API version will display dates in the ICU format as dd/MM/yyyy. Custom components that use version 44.0 or lower will display the incorrect date. For example, the JDK date February 11, 2021 (2/11/2021) will display in the ICU locale format as November 2, 2021 (2/11/2021).

In other scenarios, this month and day mismatch leads to an invalid date. For example, a JDK date of 11/28/2021 (MM/dd/yyyy) results in a ParseException "Invalid Date and Time" error when the ICU locale format tries to display it as (dd/MM/yyyy). The error occurs because there isn’t a 28th month.

Custom datetime fields edited in Salesforce Classic and inline edits on Visualforce pages always use the current Salesforce API version. Because of that behavior, when ICU is enabled, these custom fields and inline edits always use the ICU locale formats, regardless of the Visualforce page's API version. Your users can experience a ParseException error in two situations:

- The user makes an inline edit on a Visualforce page on API version 44.0 or earlier and saves their changes with invalid date in the ICU locale format (for example, 11/28/2021 in the es\_US locale).
- The user enters a date/time in a custom field in Salesforce Classic.

To avoid these issues when ICU is enabled, ensure that your Apex classes, Apex triggers, and custom Visualforce pages use API version 45.0 or later.

## Components in Managed Packages

There are two sources for Apex classes, Apex triggers, and Visualforce pages in your org. Either someone built them directly in your org, or they were included in a managed package that was installed.

Only package owners can edit the components included in a managed package. You can see items installed by a managed package in your lists, but you can’t edit them. To get updates to those items, you must install a new version of the package that contains the updates.

If you’re a package owner, update your package to use the latest API version in Apex classes, Apex triggers, and Visualforce pages that reference dates, times, integers, and currencies.

- **[Check for API Versions](https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_check_version.htm&release=264.0.0&type=5)**  
    Not sure whether your org has Apex classes, Apex triggers, and Visualforce pages? Each has a list in Setup that includes the version number.
- **[Update the API Version](https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_update_apis.htm&release=264.0.0&type=5)**  
    API version 45.0 is the minimum required version for ICU.

#### See Also

- [Adopt the ICU Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_how.htm&release=264.0.0&type=5 "The ICU locale format release update is available for all orgs. Review the high-level process to successfully migrate to the new International Components for Unicode (ICU) locale formats. Some of the formats differ from the ones provided by Oracle’s Java Development Kit (JDK). Understand how to determine the impact of changes on your org, and learn about the updates required to support the new formats.")
- [_Visualforce Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_intro.htm)