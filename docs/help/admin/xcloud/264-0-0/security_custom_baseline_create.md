---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77865a54937c4ff3dedcfaad63e6dc2c36e3ee345ffaef0cb537a1d50684fec3
title: Create a Custom Baseline for Health Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_custom_baseline_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68051175ee26609ba6f03ad91c13e57c150663983980cfaa5e8de884573e2d62
description: You can import up to five custom baselines to compare your security settings with your standards instead of the Salesforce recommended standards. For example, if you’re in financial services, you can create a custom security baseline by using FINRA standards.
products:
  - Security
release: "264"
---
# Create a Custom Baseline for Health Check

You can import up to five custom baselines to compare your security settings with your standards instead of the Salesforce recommended standards. For example, if you’re in financial services, you can create a custom security baseline by using FINRA standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96800e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96800e47 ">To view a custom baseline</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96800e47 ">
              <p>View Health Check</p>
              <p>OR</p>
              <p>View Security Center</p>
              <p style="margin-bottom:0;">Or</p>
              <p style="margin-bottom:0;">Manage Security Center</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96800e47 ">To create a custom baseline</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96800e47 ">
              <p>Manage Health Check</p>
              <p>OR</p>
              <p>View Security Center</p>
              <p style="margin-bottom:0;">Or</p>
              <p style="margin-bottom:0;">Manage Security
                Center</p>
            </td>
          </tr>
        </tbody>
      </table>

To create a custom baseline, start with the Salesforce Baseline Standard.

![Image of Baseline Control menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/health_check/cb_create_baseline_control_menu.png)

1. To export the Salesforce Baseline Standard file, from the Baseline Controls menu, select **Export Baseline**.
2. Edit the XML file with a text editor and save your changes.
    1. Adjust the risk categories to customize your scoring. The risk category affects your Health Check score. A setting in a higher risk category is weighted as more important than a lower one. Moving a setting to the Informational category removes it from the Health Check score calculation.
    2. To modify the setting values, follow the Custom Baseline File Requirements. You can’t change some values, and some settings have restricted value options. Don’t add or delete risk categories, setting names, or quotation marks. If you do, your import fails. In some security settings, a low value can be low risk, but in others, it can be high risk. For example, the lower your minimum password length value is, the riskier it is. But the lower your maximum invalid login attempts value is, the safer it is.
3. To import a file, from the Baselines Controls menu, select **Import Baseline**.
    
    1. Name your custom baseline. Spaces and some special characters are allowed. If the name is SFDC recommended or Salesforce Baseline Standard, the file fails to import.
    2. Give your custom baseline a unique API name. You can use letters and numbers, but the name must begin with a letter. It can’t contain spaces or special characters.
    3. Optionally, make your custom baseline the default baseline in Security Health Check.
    
    Unexpected information in the baseline file or a new custom baseline upload without all Health Check settings results in an import failure. If your import fails, you receive a message to help resolve the problem. See Custom Baseline File Requirements in Salesforce Help for troubleshooting assistance. You can change the baseline name, API name, and default baseline using the Edit feature in the Baseline Controls menu.
4. To confirm that your file uploaded, click the baseline dropdown and select your baseline. If you set your custom baseline as the default, it appears after import.
    
    ![an image of the Custom Baseline dropdown tool](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/health_check/cb_baseline_dropdown.png)

#### See Also

- [Custom Baseline File Requirements](https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_file_requirements.htm&release=264.0.0&type=5 "To import your Health Check custom baseline successfully, make sure that your file and settings meet the requirements.")
- [How Is the Health Check Score Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&release=264.0.0&type=5 "The Health Check score is calculated by a proprietary formula that measures how well your security settings meet the Salesforce Baseline Standard or your selected custom baseline. Settings that meet or exceed compliance raise your score, and settings at risk lower your score.")
- [Security Health Check](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check.htm&release=264.0.0&type=5 "As an admin, you can use Health Check to identify and fix potential vulnerabilities in your security settings, all from a single page. A summary score shows how your org measures against a security baseline like the Salesforce Baseline Standard. You can upload up to five custom baselines to use instead of the Salesforce Baseline Standard.")