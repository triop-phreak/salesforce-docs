---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e76b0ebe226d17111f5145fe18cd48368aa7b5c2796414d829b8cf130110816
title: Enable Processes and Rules to Inherit Status in Target Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_rule_deployment_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_rule_deployment_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fc4b29e734eb8d3bb101b074fc36b33f992e25184c3d2e182e9b00d28a17082
description: Deploy loyalty program processes and their rules in the same status as defined in the LoyaltyProgramSetup metadata type. This means that if a process and its rules are active in the source org, they are in active status in the target org. Transferring processes and rules between orgs in their original status reduces post-deployment effort.
products:
  - Loyalty Management
release: "264"
---
# Enable Processes and Rules to Inherit Status in Target Orgs

Deploy loyalty program processes and their rules in the same status as defined in the LoyaltyProgramSetup metadata type. This means that if a process and its rules are active in the source org, they are in active status in the target org. Transferring processes and rules between orgs in their original status reduces post-deployment effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13726e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13726e72 ">To ensure processes and rules inherit status in target orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13726e72 "><a name="loyalty_rule_deployment_setting__ul_nfj_lvt_5cc"><!-- --></a>
              <ul id="loyalty_rule_deployment_setting__ul_nfj_lvt_5cc">
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The **Inherit Process and Rule Status in Target Orgs after Deployment** setting controls how rule statuses are applied during a LoyaltyProgramSetup metadata deployment.

With the setting turned off, rules that were previously deployed are set to Inactive in the target org when the package is redeployed. With the setting turned on, all rules deploy in the same status as defined in the source metadata.

In the target org where you want to deploy processes and rules, peform these steps to turn on the setting.

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on Inherit Process and Rule Status in Target Orgs after Deployment.

To deploy rules associated with promotions, make sure that the status of the promotion and its associated rules match.