---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 957c32609265ed8428077ce04cfb49485c49f3fa62248edec87998e353d0c213
title: Configure Options for Publishing Alignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_prepare_publishing_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_publishing_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6001a44411e993443ca190384fb1af8f60918f794248902a005eb669752aeaee
description: Select the alignment publishing destinations that you want to appear in Territory Planning. Specify who can publish alignments to those destinations and whether to require approval for publishing alignments.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Configure Options for Publishing Alignments

Select the alignment publishing destinations that you want to appear in Territory Planning. Specify who can publish alignments to those destinations and whether to require approval for publishing alignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88229e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88229e77 ">To manage Territory Planning options in the Salesforce Maps package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88229e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Click **Configure** next to the Salesforce Maps package.
3. Under Territory Planning, click **Publish Options**.
4. Enable the publishing options that you want to appear in Territory Planning. Then for each option that you enable, select the access level and whether to require approval for publishing alignments.
    
    ![Options for publishing alignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_settings.png)