---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32de5ce2f573d9a4df302a40762839880d5f060e0911d378ff11e5e7575b9559
title: Populate Searchable Data and Test Your Campus and Program Finder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_populate_data_and_test_finder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_populate_data_and_test_finder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e040b2ea93e1cf9ca7f15d0651828d164a43b240aeb87834a845192b4e461c2
description: Run a flow to populate the Educational Institution Searchable Profile object. Then validate your data and test Campus and Program Finder to verify that the search results match your intended user experience.
products:
  - Education
release: "264"
---
# Populate Searchable Data and Test Your Campus and Program Finder

Run a flow to populate the Educational Institution Searchable Profile object. Then validate your data and test Campus and Program Finder to verify that the search results match your intended user experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27831e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27831e74 ">To run Data Processing Engine jobs and use Campus and Program Finder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27831e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. Run the EDU Admissions: Populate Educational Institution Searchable Profile flow.
    
    After the initial run, run this flow regularly to keep your searchable profile data up-to-date in Campus and Program Finder. Alternatively, [configure the EDU Admissions: Schedule Populate Educational Institution Searchable Profile Job flow](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_searchable_campus_data_dpe_flows.htm&release=264.0.0&type=5 "To run the Maintain Searchable Campus Data Data Processing Engine job, configure the EDU Admissions: Populate Educational Institution Searchable Profile flow or the EDU Admissions: Schedule Populate Educational Institution Searchable Profile Job flow.") to update your data on a schedule.
2. [Monitor the Maintain Searchable Campus Data Data Processing Engine job](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor.htm&type=5&language=en_US).
    
    Wait for the run to complete and then address any warnings or errors.
3. Review all educational institution searchable profile records.
    
    Verify that the data appears as what you want it to in the search results. If it doesn’t, modify your data and then run the flow again.
4. [Validate the search and filter functions on your Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use.htm&type=5&language=en_US).
    
    1. Open the Criteria-Based Search and Filter component on your Experience Cloud site.
    2. Use the search and filter functions to validate that your Educational Institution Searchable Profile data in the search results matches your intended user experience.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Criteria-Based Search and Filter searches identify matches by the exact word order of the field value. For example, search for the Biology learning program by entering B.S. Biology instead of Biology, and search for the Art History learning program by entering B.A. Art.