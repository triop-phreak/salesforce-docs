---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ee8040d907142a417e49263dd412d771d2b53d33d5d8dde6dbe141586355122
title: Install the Customer Engagement Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_install_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_install_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5114c885e07ba46bbea9f6cf53ddd0d7c5d4456fb5d7b05a8b91ba4a189b03a2
description: Install the Life Sciences Cloud for Customer Engagement managed package in your Salesforce org before you set up Life Sciences Customer Engagement features. The package contains the Life Sciences Commercial app, which includes an Admin Console from where you can configure Customer Engagement features in one place.
products:
  - Life Sciences
release: "264"
---
# Install the Customer Engagement Managed Package

Install the Life Sciences Cloud for Customer Engagement managed package in your Salesforce org before you set up Life Sciences Customer Engagement features. The package contains the Life Sciences Commercial app, which includes an Admin Console from where you can configure Customer Engagement features in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37139e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37139e66 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37139e66 ">Life Sciences Commercial Admin and Health Cloud Starter permission sets</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning

You can only install the managed package in an org that's already provisioned with the Life Sciences Cloud for Customer Engagement Add-on license. If you haven't purchased this license for your org, the installation link won't work.

Make sure to install the Life Sciences Cloud for Customer Engagement managed package in a new, blank org that doesn't contain pre-existing configurations. Confirm with your Account Executive during license provisioning that the licenses are applied to a new, blank org. If you plan to install the managed package in an org with pre-existing configurations, evaluate the org to test the potential impact.

1. After you complete the prerequisite setup tasks in the org where you want to install the managed package, click the package installation URL: [https://sf-industries.my.salesforce-sites.com/lifesciences](https://sf-industries.my.salesforce-sites.com/lifesciences). The link redirects you to the Salesforce login page for production orgs.
2. To install the package in a production org, continue to the next step. If you use My Domain with single sign-on (SSO), click **Use Custom Domain** on the login page, enter the custom domain name, and then click **Continue**. To install the package in a sandbox org, go to [https://test.salesforce.com](https://test.salesforce.com). Append the package link to the browser address.
3. Use your credentials to log into the Salesforce org where you want to install the package.
4. Select **Install for Admin Users only**.
5. Acknowledge the message and click **Install**.
6. Click **Done**. You receive an email when your package installation is successful. In Setup, you can also open the Installed Packages page to verify if you've installed the package successfully.