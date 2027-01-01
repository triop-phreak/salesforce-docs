---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58b551b3c12805fecde229ee650acd2bd1e5c306ab50134e6a851a0ea503e4b5
title: Set Up Data Processing Engine Definition for Site Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_setup_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_setup_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85f0defd2d71a23e7a7759b19c577ab617a6f3083fde0f1ec8a78afd7c9d5fd1
description: Transform data that's available in different objects to a searchable object by setting up the Data Processing Engine for site and investigator search. The Data Processing Engine joins, calculates, and transforms the data across the required objects and aggregates them into your search capability.
products:
  - Life Sciences
release: "264"
---
# Set Up Data Processing Engine Definition for Site Management

Transform data that's available in different objects to a searchable object by setting up the Data Processing Engine for site and investigator search. The Data Processing Engine joins, calculates, and transforms the data across the required objects and aggregates them into your search capability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242946e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242946e61 ">To set up the Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242946e61 ">Data Pipeline Base User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Data Processing Engine sources its data from healthcare providers and healthcare practitioner facilities that conduct research studies. If the number of records from healthcare practitioner facilities exceeds 1.5 million, the Data Processing Engine can encounter performance issues. Therefore, Salesforce recommends that you limit these records to 1.5 million or less. If you want to process more records, contact Salesforce Support.

Before you set up the Data Processing Engine, enable the Data Pipeline.

1. In the Site Management guided setup, under Set Up Site Investigator Search, click **Go to Setup** next to Set Up Data Processing Engine.
2. In the list of Data Processing Engine definitions, click **Populate Care Site Investigator Searchable Field**.
3. On the Site Investigator Searchable Field Data Processing Engine definition page, click the dropdown next to Save, and select **Save As**.
4. Specify a name for the new data processing engine definition, and select **Criteria-Based Search and Filter** as the process type. If needed, enter a description.
5. Save the data processing engine definition.
6. To update the search conditions for any object in the definition, click the object and add or update the condition on the Configuration page that opens. Save the changes.
7. Activate the data processing engine definition.
8. To clean up the Care Site Investigator Searchable Field entity before you run the Data Processing Engine, create another data processing engine definition or use a flow.
9. Schedule the data processing engine definition job to run based on your requirements.

#### See Also

- [_Salesforce Help_: Set Up Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&language=en_US)