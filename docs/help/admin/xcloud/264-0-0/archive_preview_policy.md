---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95ed1f0e0ec8a909a58bff9482068e6991b2918d6ed7c93a4fd923ff8288cb8d
title: Preview a Legacy Salesforce Archive Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_preview_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_preview_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d6484f3908c3fc7d76c224ad23db9010c2342f33d8bfa6cd8cd377dbfa4be9
description: Generate and acknowledge a preview of your Legacy Salesforce Archive policy. Previews estimate the number of records and files that your policy affects, helping you evaluate its impact on the data in your org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Preview a Legacy Salesforce Archive Policy

Generate and acknowledge a preview of your Legacy Salesforce Archive policy. Previews estimate the number of records and files that your policy affects, helping you evaluate its impact on the data in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80886e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80886e46 ">To create, edit, and schedule Archive Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80886e46 ">Manage Archive Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Legacy Salesforce Archive. Read about the Archive managed package in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

By default, you're required to generate and acknowledge a preview when you create an Archive policy or update its object configuration. You can publish the policy only after you acknowledge the preview.

Admins can make preview acknowledgments optional by enabling the Bypass previewing for Archive Policies setting. From Setup, go to the Archive Policy Settings page.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning Mistargeting data with your policy can result in accidental data loss. To mitigate this risk, we recommend that admins maintain the policy preview requirement.

To generate and acknowledge a policy preview:

1. On the policy details page, click **Generate Preview**.
    
    A preview job session begins running. You can track its status on the Previews tab.
2. When the preview job is complete, review the metrics on the Previews tab.
    
    Metrics include the total number of archived records and the total number of deleted files and attachments.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note During policy execution, some records can be excluded from processing due to errors or validation issues. These exclusions aren't accounted for in policy previews.
3. If the volume of affected data suggests a configuration error, review and update your policy, and then generate a new preview.
4. If you're satisfied with the preview results, click **Acknowledge**.

You're ready to publish your Archive policy.

#### See Also

- [Publish and Manage a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_policy.htm&release=264.0.0&type=5 "To add your Legacy Salesforce Archive policy to the job queue, publish it. You can also edit, delete, or immediately run a policy.")