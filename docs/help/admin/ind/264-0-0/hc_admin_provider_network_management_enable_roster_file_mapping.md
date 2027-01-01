---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c971e38e95b63a3268009a063919796c42e55a34efaf46517e65833ec22d72b0
title: Enable Roster File Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_enable_roster_file_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_enable_roster_file_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8a14df247209060689ba866c9d40964fb2971ffc883a6de6bb737d8916df0f0
description: Enable your users to streamline the roster file mapping process and keep their data up to date in the Provider Network Management data model. Follow the guided setup on the Provider Network Management Settings page for a smooth and error-free implementation.
products:
  - Health
release: "264"
---
# Enable Roster File Mapping

Enable your users to streamline the roster file mapping process and keep their data up to date in the Provider Network Management data model. Follow the guided setup on the Provider Network Management Settings page for a smooth and error-free implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud
                with the Health Cloud Provider Network Management and Genie Data Platform Starter
                add-on licenses</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225862e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">To configure and enable Provider Network Management features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">Health Cloud Provider Network Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">To create or edit Data Processing Engine definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">Use Data Processing Engine permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">To run data ingestion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">To run data ingestion in companion org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">Data Cloud One</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">To use Generative AI for roster file mapping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">Prompt Template User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225862e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Make sure Disease Surveillance or Licensing, Permitting, and Inspection features are not enabled in the org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important All the PNM entities require **ViewAll Field Access** for Community and Guest user profiles.

If you're setting up Roster File Mapping in a Data Cloud companion org, complete these steps before proceeding:

- [Set up your Data Cloud Home Org.](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&language=en_US&type=5)
- [Connect your Companion Org with your Data Cloud Home Org.](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&language=en_US&type=5)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Data Cloud One Companion license is required to connect a companion org.
- Assign the permissions listed in the User Permissions Needed section to users in your Companion Org.

Before you enable Roster File Mapping, [create a case record type](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US) in your org to organize the roster files. We recommend labeling this record type as Roster. If you use a different unique label, make sure you update the sample Apex trigger that you will use to create case-related records for roster file mapping requests.

1. From Setup, in the Quick Find box, enter Provider Network Management Settings, and then select **Provider Network Management Settings**.
2. Turn on Roster File Mapping.
3. To complete the basic configurations, follow the guided setup.
    1. In the Choose the Record Type section, click **Select** to choose a default record type to identify and manage roster cases.
    2. In the Configure Canonical Data Lake Object section, select the default data space to store Data Lake Objects (DLOs) for roster file processing.
        
        To use a data space of your choice, you need a CdpDataSpacesAddOn license.
    3. Click **Generate a Canonical Data Lake Object (DLO) Template** to create a canonical DLO for mapping incoming roster file columns. Add a meaningful suffix to the template name.
        
        Wait at least five minutes before proceeding to the next step.
    4. Refresh the page and click **Select Canonical Data Lake Object Template** to select the DLO you created.
    5. In the Configure a Data Processing Engine Definition for Data Ingestion section, click **Generate Data Processing Engine Definition Templates**. Add a suffix to identify your DPE Definition. Then, select all three-level DPEs using the suffix you added.