---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b8cade87315b0d7bea0b3d3b8c1dd11fc85563af5d082d6560fe0be1f033327
title: Set Up Advanced Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_advanced_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_advanced_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051d15b35faeb62a3cc2e95cdf3ceadffbc2ae34b2b2307f6bd63eab47d3692b
description: Help students find course sections that meet their specific criteria by configuring Advanced Search. Then, make Advanced Search available on your Experience Cloud site.
products:
  - Education
release: "264"
---
# Set Up Advanced Search

Help students find course sections that meet their specific criteria by configuring Advanced Search. Then, make Advanced Search available on your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53915e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53915e71 ">To turn on Advanced Academic Operations and configure Advanced Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53915e71 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you start, [set up Course Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_search.htm&release=264.0.0&type=5 "To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.") and [turn on Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.").

1. Update course offering records that you created before Summer '26 to recalculate the Availability Status field.
    
    Education Cloud calculates the Availability Status field value from the enrollment and waitlist data on each course offering. To recalculate the availability status of your existing course offerings, change the value in one of these fields: Enrollment Capacity, Waitlist Capacity, or Waitlist Status. Use Data Loader, an Apex script, or another method of your choice. This record update makes sure that Advanced Search returns accurate availability results for course offerings created before Summer '26. If you have many course offerings for completed academic sessions, update only current and future course offerings.
2. To use the Section Meeting Days search field, [set up the Section Meeting Days field for Advanced Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_meeting_days_for_advanced_search.htm&release=264.0.0&type=5 "Provide students with a search field based on section meeting days. To use the Section Meeting Days field in Advanced Search, grant field access and update the day-of-week fields on course offering schedule records by modifying a flow.").
    
    The setup process requires you to modify a flow to update the day-of-week fields on course offering schedule records and grant the necessary field access.
3. Make Advanced Search available on your Experience Cloud site.
    1. From Setup, find and select **Digital Experiences**, and then select **All Sites**.
    2. Open the Experience Builder of your Experience Cloud site.
    3. On your Course Search page in Experience Builder, click the **Course Search** component.
    4. In the Advanced Search Fields section on the configuration panel, select the search fields that you want to make available in Advanced Search.
    5. To add more fields, in the Additional Advanced Search Fields section, click **Select**, and then add up to 15 fields.
        
        Advanced Search supports date, checkbox, picklist, and number fields on the Course Offering, Learning Course, and Learning objects.
    6. Save your selections.
    7. Publish the site.