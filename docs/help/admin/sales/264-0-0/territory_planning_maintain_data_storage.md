---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89a860d86ea15e7e99aa229db8345609496106fadbeaed7e1bd8ede9e341ed26
title: Load Datasets and Alignments Efficiently
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_maintain_data_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_maintain_data_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 760a00ccc52f68dbc812179815b16ca58dd2d5a2d673a16f529f96ca99f1f6d7
description: Improve load time for alignments with high data volumes and overall performance using data management settings in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Load Datasets and Alignments Efficiently

Improve load time for alignments with high data volumes and overall performance using data management settings in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64517e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64517e77 ">To manage Territory Planning options in the Salesforce Maps package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64517e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Next to the Salesforce Maps package, click **Configure**.
3. Under Territory Planning, click **Data Management**.
4. To improve load time when optimizing and updating alignments with high data volumes, select the options to process data in parallel.
    
    ![Territory planning settings showing parallel processing options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_data_loading_efficiently.png)
    
    Adjust the batch size for fields and data according to your business needs.
5. To clean up obsolete datasets and alignments, click **Permanently Delete**.
6. To avoid the task of removing deleted datasets and alignments from the recycle bin, select **Skip Recycle Bin**.