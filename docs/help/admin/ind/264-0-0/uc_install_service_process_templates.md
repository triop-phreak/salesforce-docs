---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a428cb6e2ffeb05bb5e116472b1f84b4ed90e9989faa53785b4ed43a5cc7b70
title: Install Service Process Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_install_service_process_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_install_service_process_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5dbf8d3f5206d931f47f630bee5a90b7306ab0ffbfa58661f2f9b0e6fa2dd25
description: Start with predefined service processes by reviewing, configuring, and installing templates individually or in bulk.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Install Service Process Templates

Start with predefined service processes by reviewing, configuring, and installing templates individually or in bulk.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3416e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3416e69 ">To install templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3416e69 ">
              <p>Unified Catalog Admin user </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Service Process Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

## Install Templates Individually or in Bulk

1. From the Unified Catalog home page, select the Templates tab.
    
    The Template Library tab shows the templates available for your license type.
2. To review a template, click **Preview** on its card. To review the template details, click **Open Template**.
3. To install a template individually:
    1. From the Template Library tab, click the template card that you want to install.
    2. On the Template Details page, click **Install**.
    3. On the Install Template page, enter a unique name and description, and then select a catalog and category for the service process.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
        
        Note Some templates require additional configuration. Depending on the flow connector associated with the template, a wizard guides you through the installation. Use an existing flow connector or create one.
    4. Turn on **Deploy as Active** to make the new service process available to users.
    5. Click **Install**.
        
        After the service process is created, the Attributes and Products page opens.
4. To install multiple templates:
    1. On the Template Library tab, turn on **Select multiple templates**.
    2. On each template card, click **Select** to choose the templates that you want to install.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
        
        Note You can’t select templates that require additional configuration for bulk installation. Install these templates individually.
    3. Click **Install Selected Templates**.
    4. On the Install Templates Details page, complete the row for each service process. Enter a unique name and description, and then select a catalog and category in every empty row.
    5. Click **Install**.
        
        When the generation process is complete, you receive an in-app notification.
    6. Click the notification to open the Installation History tab and review the job.
        
        To review all installation jobs, click **View All Jobs**.
    7. Access the new service processes from the Installation History or Service Processes tab.

## Monitor Installation Progress, Retry Failures, and View History

Track installation jobs, review errors, retry failed installations, and access installation history.

1. From the Templates page, select the Installation History tab.
2. Review the template installation jobs, including their start and end dates, initiating users, and current statuses.
3. Check the Status column for failed installations. To review an error, select **View Details** for the record.
4. To retry an entire installation job, click the **Retry** icon.
5. On the Retry Installation page, update the configuration and submit the job.
6. Click **Refresh** to review the updated service process links, end dates, and statuses.

After installation, [configure the process attributes and products](https://help.salesforce.com/s/articleView?id=ind.uc_configure_process_attributes_and_products.htm&release=264.0.0&type=5 "Define the information that a service process collects from requestors and the products available for selection. Organize attributes and product collections on pages in the request intake form."), complete the remaining configuration, save the service process, and activate it.