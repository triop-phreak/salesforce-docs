---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df9872359128893f0bb790541014ecc878e5cbd6cdb03782288292c2795a683f
title: Define and Deploy Security Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_deploy_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_deploy_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3077c9772c61b9bdbcc331b06a9ace7891803c6f41a87048e9fd6cecbb6fb105
description: You can define security-related policies and deploy them to the tenants that you choose. Use data gathered in Security Center to identify settings that matter most to you.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Define and Deploy Security Policies

You can define security-related policies and deploy them to the tenants that you choose. Use data gathered in Security Center to identify settings that matter most to you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155565e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155565e64 ">To view Security Center pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155565e64 ">View Security Center</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155565e64 ">To create and edit security policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155565e64 ">Manage Security Center</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Deployed Security Policy settings overwrite existing settings in the target tenants.

To create a Security Policy:

1. On the Security Center dashboard, click the **Security Policies** tab, and then click **New Security Policy**.
2. Follow the prompts to define your policy, and then select the tenants that you want the policy to apply to.
3. Save the Security Policy as a draft, or save and activate it.
4. To view a policy’s details, on the Security Policies tab, click the name of the policy.
    
    ![Security Policy options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_help_security_policies.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The only tenants displayed for the mobile app security policy type are the connected tenants that are licensed for mobile app security.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

Your business handles highly sensitive customer data, so you want to establish a Health Check Baseline with a higher risk setting than the Salesforce Baseline Standard. Create and upload a baseline to the Security Center, and deploy it to the relevant tenants.

You then decide that the baseline setting is too strict, so you make a new version of the policy. The updated Health Check Baseline is then applied to the same tenants as the original baseline.

On the Security Policies page, use the dropdown menu to activate, deactivate, or edit a policy. When you edit a policy, it saves as a new version. You can still change the settings in a specific tenant after a Security Policy is deployed to it.

#### See Also

- [Enable and Configure Mobile App Security Policies](https://help.salesforce.com/s/articleViewid=sf.mobile_security_mam_setup_ui.htm)