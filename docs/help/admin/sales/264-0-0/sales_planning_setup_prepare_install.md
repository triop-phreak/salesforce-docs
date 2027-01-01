---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0a0a36805959965435f3f6c4bd2f7aecc411e4856ae70ed879aa0fe0dffb21f
title: Install Sales Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_planning_setup_prepare_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6594fc2a2321e10f0d71fad38ba36d0726cf3f8e9c69fe7b5f1923bcc5e628b
description: Access the Sales Planning and Territory Planning managed packages and then install them before you grant your stakeholders permissions.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Install Sales Planning

Access the Sales Planning and Territory Planning managed packages and then install them before you grant your stakeholders permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83199e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83199e70 ">To install packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83199e70 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. [Access the Sales Planning managed package](https://sfdc.co/salesplanninginstall). Then log in to Salesforce.
2. Select **Install for Admins Only**.
3. Click **Install**.
4. Select **Yes, grant access to these third party websites** and click **Continue**.
5. If a message indicates that the installation is taking longer than expected, click **Done**.
    
    We send you an email notification after the installation finishes. The installed package appears as a trial for up to 72 hours.
6. To carve territories as part of your sales planning processes, install Territory Planning within the Salesforce Maps managed package. See [Install Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_installation.htm&language=en_US).