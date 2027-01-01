---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e31a8594c202c04989f5d45b26619a804d3e57034c4901423b989e8e49d3868f
title: Reinstall the Unmanaged Package (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_reinstall_unmanaged_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_reinstall_unmanaged_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa41b21ccb23fe45315f92ba4ae8e03a20bf8c3207b69e81f62291aa0bdc71d9
description: To add the Retail Banking field sets, first remove the unmanaged package from your installation and then install the latest unmanaged package.
products:
  - Financial Services
release: "264"
---
# Reinstall the Unmanaged Package (Managed Package)

To add the Retail Banking field sets, first remove the unmanaged package from your installation and then install the latest unmanaged package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you’ve made just a few customizations to your field sets, we recommend that you make a note of these customizations, install the unmanaged package, and then reapply the customizations.

Install the unmanaged package as follows:

1. To remove the unmanaged package:
    1. From Setup, enter Installed in Quick Find, then select **Installed Packages**.
    2. Next to the Financial Services Cloud unmanaged package, click **Uninstall**.
    3. Select **Yes, I want to uninstall** and click **Uninstall**.
2. To install the unmanaged package:
    1. Locate the link to the Financial Services Cloud unmanaged package in the Product Specific Terms section of your order form.
    2. Copy the URL for the unmanaged package into your browser navigation bar and press **Enter**.
    3. Enter the password you received from Salesforce.
    4. Select **Install for Specific Profiles...**
    5. Scroll down to the Personal Banker profile. Set the Access Level to Full Access. This step maps the cloned profile that you created to the Personal Banker profile provided in the package.
    6. Select **Install**.
        
        If it takes a while, you can select **Done** and move on to do something else while the installation finishes. Check your email for confirmation that the installation was successful.
    7. Verify the installation of the unmanaged package.
        
        1. From Setup, enter Installed Packages in Quick Find, then select **Installed Packages**.
        2. Look for **Financial Services Ext**.