---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5187e38fb406f8fe0e94d0feb8929b177ce5afaae652f82653b7eb31f9b37d71
title: Generate Compliance Cycles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_generate_compliance_cycles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_generate_compliance_cycles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a92ef0e6f18f6b751b6e0ad32835b2800340d05c6ca5fec919dd30b05b85569
description: When sales representatives confirm delivery for a newly launch product to an HCO, generate compliance cycles for the HCO.
products:
  - Life Sciences
release: "264"
---
# Generate Compliance Cycles

When sales representatives confirm delivery for a newly launch product to an HCO, generate compliance cycles for the HCO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d238283e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d238283e68 ">To generate compliance cycles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d238283e68 ">
              <p>Life Science Commercial Admin permission set</p>
              <p> or </p>
              <p style="margin-bottom:0;">Life Sciences Field Sales
                Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts Compliance**.
2. Select an account compliance and then click **Start Action Plan**.
    
    You can start, stop, or restart an account compliance only from the web and by using the configured quick action button. If you're on a mobile device, click View On Web, and then click start the action plan from the web.
3. Select a start date and save your changes.
    
    The status of the action plan is set to **In Progress**. Life Sciences Cloud generates pre-cycles and cycles, and the cycles are visible in the Items tab.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)

Tip To generate compliance cycles for multiple accounts, bulk update account compliance status by using connect API.