---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4b8c0eddf3a2d114eb2f750ca94ed910f2ced283df374b27bcb1b77013c8b54
title: Create a Default Criteria-Based Search and Filter Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_create_default_cbsf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_create_default_cbsf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9586cd9f24878ad5727497336eb35c3e214e28957c2d0151cff2b8f984dc5bbb
description: To search for sites and investigators, create a default search configuration that’s specific to your search definitions. In addition to the basic search configuration, this Criteria-Based Search and Filter configuration defines the configurations for the searchable object and the required search action. For the Agentforce capabilities for site selection, search and filter is automatically configured when you set up the Site Selection Assistance topic.
products:
  - Life Sciences
release: "264"
---
# Create a Default Criteria-Based Search and Filter Configuration

To search for sites and investigators, create a default search configuration that’s specific to your search definitions. In addition to the basic search configuration, this Criteria-Based Search and Filter configuration defines the configurations for the searchable object and the required search action. For the Agentforce capabilities for site selection, search and filter is automatically configured when you set up the Site Selection Assistance topic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40733e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40733e55 ">To create a default Criteria-Based Search and Filter configuration</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40733e55 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Criteria-Based Search and Filter</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The values in the Filter Field Parsing section in the configuration appear as a picklist.

Before you create the default search configuration, make sure that you set up the Data Processing Engine definitions for the site and investigator search.

1. In the Site Management guided setup, under Set Up Site Investigator Search, click **Create Configuration** next to Create a Default Criteria-Based Search and Filter Configuration.
    
    An active search configuration with the required configuration records is created.
2. To update the fields in the search configuration, from Setup, go to the Criteria-Based Search and Filter setup page, and click **Site Investigator Search**. Click **Edit** and update the fields.

After you configure Criteria-Based Search and Filter, add the Criteria-Based Search and Filter component to a page.

- **[Configure Sharing Rules for Healthcare Facility Code Set](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_enable_sharing_rules_for_codeset.htm&release=264.0.0&type=5)**  
    The search for a Healthcare facility uses information in the Codeset field that is defined on the Code Set Bundle object. Code Set Bundle is a generic object that you can also use to store information that isn't related to site management. To help the Site Management users view only the healthcare facilities in the codeset, configure the object sharing rules feature on the Code Set Bundle object.

#### See Also

- [_Salesforce Help_: Set Up Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_set_up.htm&language=en_US)
- [_Salesforce Help_: Add the Criteria-Based Search and Filter Component to a Page](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_component.htm&language=en_US)