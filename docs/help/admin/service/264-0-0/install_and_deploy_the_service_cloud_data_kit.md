---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11cb6d88671f213e7a2827e9e2eb69b5b692a9c9207c8bf88930932395ff6681
title: Install and Deploy the Service Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/install_and_deploy_the_service_cloud_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.install_and_deploy_the_service_cloud_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 638b2bf51ee14786bb2a3bd30e1acb5e91f18d3c2186f894eea40ebd25988148
description: Data kits provide templates for mapping Salesforce data to the Data 360 data model. The Service data kit activates standard objects, such as Case and Account, to identify service trends. The Proactive Service kit installs the Service Campaign and Service Campaign Member Data Model Objects (DMOs) along with their required mappings. These mappings enable the system to track outreach progress and link customer segments to specific service initiatives.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Install and Deploy the Service Data Kit

Data kits provide templates for mapping Salesforce data to the Data 360 data model. The Service data kit activates standard objects, such as Case and Account, to identify service trends. The Proactive Service kit installs the Service Campaign and Service Campaign Member Data Model Objects (DMOs) along with their required mappings. These mappings enable the system to track outreach progress and link customer segments to specific service initiatives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98205e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98205e79 ">To create a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98205e79 ">Data 360 Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98205e79 ">To access Data 360 Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98205e79 ">System admin profile OR Data 360 Architect permission set </td>

          </tr>
        </tbody>
      </table>

Make sure you have set up your Salesforce CRM connection in Data 360. For more information, see [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&type=5&language=en_US).

The data kit provides a template to map your Salesforce data to the Data 360 data model. Installing this kit activates the standard objects, such as Case and Account, which are necessary for identifying service trends and customer segments.

1. Click the **Setup** gear icon and select **Data 360 Setup**.
2. Under Configuration, select **Salesforce CRM**.
3. Locate the **Service Cloud** bundle and click the menu button on the right.
4. Select **Install**. If you already have the kit, select Upgrade to ensure that you have the latest bundles.
5. Follow the Package Install flow to complete the installation.
6. Return to Data 360 Setup and select **Data Kits** under the Tools menu.
7. Select **ServiceDK** and deploy the Service data bundle.