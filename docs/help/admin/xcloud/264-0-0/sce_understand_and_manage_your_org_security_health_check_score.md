---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 774b19bbaace3f49dd06c390d3d131e6841072f3fcfb7ce7480b63595852aec4
title: Understand and Manage Your Org’s Security Health Check Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sce_understand_and_manage_your_org_security_health_check_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sce_understand_and_manage_your_org_security_health_check_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50cdcaa11c43e860ae148a307c8e6c427612c8688cfea237ca4fa32b156b6c7e
description: The Security Health Check detail page in Security Center Essentials helps you monitor your org's security posture over time by tracking how well your security settings meet the Salesforce Baseline Standard or a custom baseline you created. Security Center Essentials stores Security Health Check data for 30 days.
products:
  - Security
release: "264"
---
# Understand and Manage Your Org’s Security Health Check Score

The Security Health Check detail page in Security Center Essentials helps you monitor your org's security posture over time by tracking how well your security settings meet the Salesforce Baseline Standard or a custom baseline you created. Security Center Essentials stores Security Health Check data for 30 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d87260e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87260e63 ">To view Security Center Essentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87260e63 ">View Security Center Pages system permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

This content relates to Security Center Essentials. Licensed Security Center customers get the full-featured, multitenant version with additional capabilities.

The Health Check Score's detailed view shows your org's security settings categorized as high-risk, medium-risk, low-risk, and informational, based on how important they are for your org’s security according to the baseline standard your org is using. Within those four categories, each setting has one of three statuses: Compliant, Warning, or Critical. Settings that meet or exceed the baseline standard are compliant and raise your score. Settings that don't meet the baseline lower your score.

1. From the App Launcher, find and select **Security Center**. Security Center Essentials appears.
2. From the dashboard, go to the Security Health Check metric. Its detail page shows your org's Health Check score for the most recent 30 days.
3. Click **Update Data** if you need to manually refresh the metric with the latest information.
4. Review the trend line to identify changes in your org's security posture over time.
5. Hover over any point on the trend line to see your org's score for that specific date.
6. To see which security settings contributed to a specific day's score, click the score number in the Totals by Date table.
7. Review the settings and their states and make adjustments in your org as needed to improve your health check score.
    
    ![Security Center Essentials Security Health Check detail page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sce_health_check_score.png)
    
    ![Security Center Essentials Security Health Check Score settings list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sce_health_check_score_detail.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

You're an admin for a small business using Security Center Essentials to monitor your org's security. You notice that your Health Check score dropped from 78% to 65% over the past week. You click the Security Health Check tile to open the detail page and review the trend line. You see a sharp decline starting five days ago. You click that day's score in the Totals by Date table and discover that several password policy settings changed from Compliant to Critical status.

You realize that a recent policy update weakened your password requirements. With this information, you adjust the password policies to meet the baseline standard, improving your org's security score and overall security posture.