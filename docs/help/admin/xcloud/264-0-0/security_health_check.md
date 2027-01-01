---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 644e4bc677dbaba4cec447bff30d389df7d182c2d88fbff92dd9937ec1fdfad1
title: Security Health Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_health_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_health_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c987d146618506340117808034196238c0143ce38c89f69853e712f3c9d2fdaf
description: As an admin, you can use Health Check to identify and fix potential vulnerabilities in your security settings, all from a single page. A summary score shows how your org measures against a security baseline like the Salesforce Baseline Standard. You can upload up to five custom baselines to use instead of the Salesforce Baseline Standard.
products:
  - Security
release: "264"
---
# Security Health Check

As an admin, you can use Health Check to identify and fix potential vulnerabilities in your security settings, all from a single page. A summary score shows how your org measures against a security baseline like the Salesforce Baseline Standard. You can upload up to five custom baselines to use instead of the Salesforce Baseline Standard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79591e71">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e71 ">To view Health Check and export custom baselines:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e71 ">
            <p>View Health Check</p>
            <p>OR</p>
            <p>View Security Center</p>
            <p style="margin-bottom:0;">Or</p>
            <p style="margin-bottom:0;">Manage Security
              Center</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e71 ">To import custom baselines:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e71 ">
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

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip Setup with Agentforce can help you review your Security Health Check score. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Org Health and Usage in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_org_health_usage.htm&language=en_US).

From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Health Check**.

![Health Check page with score and High Risk settings shown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/health_check/health_check_full.png)

In the baseline dropdown (1), choose the Salesforce Baseline Standard or a custom baseline. The baseline consists of recommended values for High-Risk, Medium-Risk, Low-Risk, and Informational Security Settings (2). If you change settings to be less restrictive than in the baseline, your health check score (3) and grade (4) decreases.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note New signals are occasionally introduced which may impact your current Health Check Score. Review your baseline configurations to include any new signals and resolve any non-compliant settings to increase your score.

Your settings are shown with information about how they compare against baseline values (5). To remediate a risk, edit the setting (6) or use Fix Risks (7) to quickly change settings to your selected baseline’s recommended values without leaving the Health Check page. You can import, export, edit, or delete a custom baseline with the baseline control menu (8).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

Suppose that you changed your password minimum length from 8 (the default value) to 5, and changed other Password Policies settings to be less restrictive. These changes make your users’ passwords more vulnerable to guessing and other brute force attacks. As a result, your overall score decreases and the settings are listed as risks.

## Fix Risks Limitations

Not all settings can be changed using the Fix Risks button. If a setting you want to adjust doesn’t appear on the Fix Risks screen, change it manually using the Edit link on the Health Check page. The Health Check detail page in the Security Center app saves you time by aggregating multiple Health Check scores and settings in one place. For more information, see [Take Charge of Your Security Goals with Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center.htm&language=en_US).

- **[How Is the Health Check Score Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&release=264.0.0&type=5)**  
    The Health Check score is calculated by a proprietary formula that measures how well your security settings meet the Salesforce Baseline Standard or your selected custom baseline. Settings that meet or exceed compliance raise your score, and settings at risk lower your score.
- **[Set Up Security Health Check Score Notifications](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_notifications.htm&release=264.0.0&type=5)**  
    Configure who receives weekly notifications if your Health Check score decreases. These alerts keep admins informed without the need for manual monitoring.
- **[Create a Custom Baseline for Health Check](https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_create.htm&release=264.0.0&type=5)**  
    You can import up to five custom baselines to compare your security settings with your standards instead of the Salesforce recommended standards. For example, if you’re in financial services, you can create a custom security baseline by using FINRA standards.
- **[Custom Baseline File Requirements](https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_file_requirements.htm&release=264.0.0&type=5)**  
    To import your Health Check custom baseline successfully, make sure that your file and settings meet the requirements.

#### See Also

- [How Is the Health Check Score Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&release=264.0.0&type=5 "The Health Check score is calculated by a proprietary formula that measures how well your security settings meet the Salesforce Baseline Standard or your selected custom baseline. Settings that meet or exceed compliance raise your score, and settings at risk lower your score.")
- [View and Monitor Health Check Data in Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center_health_check_data.htm&type=5&language=en_US)