---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9653bce45fa0ca6435cc54c25258c5d30eeeb210cbd07082a69efc29c18baf25
title: Install Revenue Cloud Accelerators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_install_revenue_accelerators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_install_revenue_accelerators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 462099eb581e278f0df8b5450ad5d2be4bf12c12071d567b369bd39e05f73480
description: Install all accelerator bundles by using custom installation in a sandbox.
products:
  - Revenue Cloud
release: "264"
---
# Install Revenue Cloud Accelerators

Install all accelerator bundles by using custom installation in a sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d99032e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99032e79 ">To set up Revenue Management with Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99032e79 ">Customize Application AND Assign Permission Sets AND Modify Metadata Through
              Metadata API Functions AND Apex REST Services AND API Enabled</td>

          </tr>
        </tbody>
      </table>

Complete Revenue Cloud Initial Setup in Salesforce Go and turn on the required settings.

1. In Salesforce Go, click **Set Up** for an accelerator.
2. Start a custom installation.
3. Click **Select** for the bundles that you want to install, and then click **Next**.
4. Review the terms and conditions and click **Next**.
5. Click **Run Conflict Check** to identify any metadata conflicts.
6. Click **Install**.

#### See Also

- [Set Up Revenue Management with Salesforce Go](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_go.htm&language=en_US)