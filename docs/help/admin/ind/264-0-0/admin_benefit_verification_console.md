---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd1df7d8f41be22d3594f1dd111563a5f979cabcc19287b611764900e62511e7
title: Configure the Benefits Verification Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_benefit_verification_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_benefit_verification_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: effd33c61449a73889b14c435a05476c798dee1ae125565c35a11abfe3b8c7e4
description: Make it easy for your call center agents to verify patient benefits by adding the Benefits Verification component to a Lightning page such as the patient record page.
products:
  - Health
release: "264"
---
# Configure the Benefits Verification Component

Make it easy for your call center agents to verify patient benefits by adding the Benefits Verification component to a Lightning page such as the patient record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247824e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247824e66 ">To modify record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247824e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On any Account or Case page, click the gear icon and select **Edit page**.
2. In the editor, drag **Benefits Verification** from the Components panel and drop it on the page.
3. Save your changes and activate the page as needed.

The component shows data from the Member Plan object and includes a Verify Benefits button. It also shows prior verification requests by date.

![Account record page activation window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/benefit_verification_component.png)