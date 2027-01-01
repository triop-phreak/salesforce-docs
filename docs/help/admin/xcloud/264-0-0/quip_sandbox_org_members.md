---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f230beed1d5c0ca96fad5dc05d498234312359d77f8bbd999e540517e7bcd4c6
title: Let Sandbox Users Log In to Quip with SSO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_sandbox_org_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_sandbox_org_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b6d7a8d2c21be94e96726d3986b76e13cb1c46d03421b4844701174fba3db14
description: Add your sandbox orgs to the Quip Admin Console so that your sandbox users can automatically use Salesforce Single Sign-On to log in to Quip.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Let Sandbox Users Log In to Quip with SSO

Add your sandbox orgs to the Quip Admin Console so that your sandbox users can automatically use Salesforce Single Sign-On to log in to Quip.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3489e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3489e55 ">To add a Salesforce sandbox in Quip:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3489e55 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
              sandbox types)</td>

          </tr>
        </tbody>
      </table>

To let your Salesforce sandbox users log in to Quip with SSO, [connect your sandbox to Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.anywhere_add_sandbox_org.htm&release=264.0.0&type=5 "Use Quip Advanced and Quip (previously Quip for Customer 360) features in a Salesforce sandbox.").

1. Go the Quip Admin Console and log in with your Quip admin credentials.
2. Under Settings, click **Accounts & Access**.
3. Under the Salesforce Org Member Policy section, click the dropdown next to **Add Salesforce Org**. Select **Add Salesforce Sandbox Org**.
    
    ![Add Salesforce Sandbox dropdown option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_sandbox_org_policy.png)
4. Log in to your Salesforce sandbox and click **Add Salesforce Org**.

Users from your Salesforce sandbox org can now automatically log in to Quip using SSO without requesting access.