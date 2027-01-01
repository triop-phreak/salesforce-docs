---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a41aa0a3f5a8aedfd8c4875f905026e8864f6eb182075c5121a9534cba162c5
title: Install a Personalization Pipeline Intelligence Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_install_pers_pipeline_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_install_pers_pipeline_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecc8d0c6b2665ed72191c7a2986d83a961e0fd014f739589158baf0f6eea5d45
description: Install the Personalization Pipeline Intelligence dashboard to view pipeline intelligence personalization metrics. You can install one pipeline intelligence dashboard in a data space.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Install a Personalization Pipeline Intelligence Dashboard

Install the Personalization Pipeline Intelligence dashboard to view pipeline intelligence personalization metrics. You can install one pipeline intelligence dashboard in a data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12354e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12354e27 ">To install a Personalization Intelligence dashboard:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12354e27 ">Personalization Intelligence User permission set</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important

Before installing a Personalization Intelligence dashboard, ensure that the data space you plan to use contains the Daily Personalization Requests and Daily Personalization Uniques calculated insights. These calculated insights, and any associated queries, are billable events within Data 360.

1. From Setup, click **Personalization Setup**.
2. Under Personalization Setup Options, click the **Foundational Setup** tab.
3. In the Personalization Pipeline Intelligence Dashboard Setup section, make sure that CRM Analytics is enabled.
    1. If CRM Analytics isn't enabled, click **Enable** to open the Getting Started page in Setup.
    2. Click **Enable CRM Analytics**.
4. In the Install the Personalization Pipeline Intelligence Dashboard section, click **Select Data Space**.
5. Select a data space that you want to install the pipeline intelligence dashboard into.
    
    The data space you select must already have Salesforce Personalization foundational data deployed.
6. Click **Install**.