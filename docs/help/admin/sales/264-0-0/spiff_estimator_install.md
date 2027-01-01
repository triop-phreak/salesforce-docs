---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cddd5d89f747b05654afc101b8f3584bf743bfb877bed2a8c457a8cd52c2be6
title: Install Salesforce Spiff Commission Estimator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc91754a9a1c7b9bed153feb3af7150dc8b877155b9d8dd2c7ddae026f994f7d
description: To install the Salesforce Spiff Commission Estimator managed package, configure prerequisites and install the package from an installation link.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Install Salesforce Spiff Commission Estimator

To install the Salesforce Spiff Commission Estimator managed package, configure prerequisites and install the package from an installation link.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81860e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81860e76 ">To install a Salesforce managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81860e76 ">(Salesforce) Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

## Log In to Salesforce

Log in to a Salesforce environment that you connected to Spiff. The Spiff Commission Estimator is compatible with any Salesforce org that you connect in Spiff, including Salesforce sandboxes. See [Add a Salesforce Connector](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_add.htm&release=264.0.0&type=5 "To sync data from Salesforce with Salesforce Spiff, add a connector. You can set up connectors for up to five Salesforce orgs.").

The estimator uses the default Spiff users table and its corresponding plan assignments and payout rules for estimating commissions in connected Salesforce environments. Depending on how you set up the default Spiff users table and how many connected Salesforce environments you’re installing the estimator in, there can be some extra setup steps.

- If you install the estimator in the same Salesforce environment that you used for importing user records, there’s no extra setup.
- If you install the estimator in a different connected Salesforce environment than where you imported user records from, the estimator still tries to use the default users table and its corresponding plan assignments and payout rules. In this case, the estimator doesn’t work correctly. Manually upload a new set of users with their own plan assignments and payout rules for use with the estimator in this environment. See [Import Users in Salesforce Spiff Manually](https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_manual_import.htm&release=264.0.0&type=5 "Admins can manually import users in Salesforce Spiff by downloading, modifying, and uploading a template .csv file. You can also add other admins.").

## Install the Salesforce CPQ Managed Package (Quotes Only)

If you plan to use the Spiff Commission Estimator for quotes, first install the Salesforce CPQ managed package. If you plan to use the Spiff Commission Estimator for opportunities only, skip these steps.

1. Turn on Chatter.
    
    See [Enable Chatter](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_enable_chatter.htm&type=5&language=en_US).
2. Install the Salesforce CPQ managed package.
    
    See [Install or Upgrade Salesforce CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_install_cpq_package.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)
    
    Important Salesforce Spiff supports only Salesforce CPQ Winter ’22 patch 4 (version 234.4) or later. If you have this version of the Salesforce CPQ managed package installed already, skip these steps.

## Install the Salesforce Spiff Commission Estimator Managed Package

1. Go to https://sfdc.co/salescommissioninstall and log in as a Salesforce admin.
2. Select **Install for Admins Only** and click **Install**.
    
    Install for users with the default System Administrator profile or a custom admin profile.
3. Approve third-party access for Spiff.
4. Make sure that spiff.com is in your Salesforce allow list.

#### See Also

- [Add a Salesforce Connector](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_add.htm&release=264.0.0&type=5 "To sync data from Salesforce with Salesforce Spiff, add a connector. You can set up connectors for up to five Salesforce orgs.")
- [Embed Salesforce Spiff in a Salesforce Page](https://help.salesforce.com/s/articleView?id=sales.spiff_embed.htm&release=264.0.0&type=5 "Help sales reps track progress toward commission goals directly where they manage deals. Embed Salesforce Spiff in a Visualforce page iframe so that your Spiff and Salesforce users can more easily focus on their flow of work without changing browser tabs.")