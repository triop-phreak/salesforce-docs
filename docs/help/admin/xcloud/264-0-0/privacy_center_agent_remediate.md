---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8803a53377d66b2cdeeda4e0a5d188a0f6cf7eadd3f548ad684e82ffd7d80d0
title: Discover and Resolve Compliance Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_center_agent_remediate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_remediate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af061ab151584d4bca12cac9de33bc75c9165097f118f9cc9f09c6851152df0b
description: Review compliance issues identified by Compliance Agent and apply AI-recommended solutions to bring your org into compliance.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Discover and Resolve Compliance Issues

Review compliance issues identified by Compliance Agent and apply AI-recommended solutions to bring your org into compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 editions. This feature is available to customers with a Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18194e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18194e66 ">To set up and use Compliance Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18194e66 ">Manage Privacy Agent</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18194e66 ">To view Compliance Agent issues and audit logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18194e66 ">View Privacy Agent</td>

          </tr>
        </tbody>
      </table>

The home page shows your compliance score and a summary of recent issues by risk severity: high-risk, medium-risk, and low-risk. Daily scans run automatically, and you can trigger on-demand scans from the Org Check Issues and New Compliance Issues tiles. Full scan results are available on the Issues tab, where you can view and filter issues.

1. To view all compliance issues with filter options, click the **Issues** tab.
    
    Use the filters to narrow the list, or search by affected object.
2. Next to any issue on the home page or **Issues** tab, click **Resolve**.
3. Review the AI-generated issue summary, including affected objects and fields, risk level, and related regulation.
4. Under **Solutions**, next to the solution you want, click **Apply Solution**, and then confirm your choice.
    
    The agent applies the solution and records all actions in the Audit Log tab.