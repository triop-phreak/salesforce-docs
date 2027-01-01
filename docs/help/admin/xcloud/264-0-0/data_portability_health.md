---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89ac20a7f5670ba4c173e0b5d1c6111ef858cc37c8c3668f8f849660ee834cf2
title: Data Access and Export for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_portability_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_portability_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3bf7568e32f1e27b8684bc0220adaeb19ee38154350e89b7bbb5c2855250805
description: Your customers can request a copy of the data received from them and stored in Health Cloud. To work toward complying with various data protection and privacy regulations, export the data and pack it up.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Access and Export for Health Cloud

Your customers can request a copy of the data received from them and stored in Health Cloud. To work toward complying with various data protection and privacy regulations, export the data and pack it up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

Some laws require you and your company to let customers take their data with them. We’ve listed a few of the obligations that are important to many companies collecting and processing their customers’ data.

- General Data Protection Regulation (GDPR), European Union
- Customer Contracts
- California Consumer Privacy Act (CCPA), United States

If you have customers or users who want to take the data that you’ve received from them, review these common requests. We’ve provided links to the procedures related to those requests.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14957e72">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14957e75">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14957e78">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d14957e72 ">My patient wants to move all her data to another health care provider and leave
            no record with the old one.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d14957e75 ">
            <ul>
              <li>
                <a href="https://help.salesforce.com/articleView?id=rd_reports_build.htm&amp;type=5&amp;language=en_US" target="_blank">Build a Report</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/articleView?id=exporting_data.htm&amp;language=en_US" target="_blank">Export
                  Data</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/articleView?id=admin_delete_data.htm&amp;language=en_US" target="_blank">Delete Patient Data</a>
              </li>

              <li>Retrieve, export, and delete the <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkactivityaudit.htm" target="_blank"><span>NetworkActivityAudit</span></a> records for the patient</li>

            </ul>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d14957e78 ">
            <p>Consider which data format best suits your patient’s needs. You can obtain data
              from reports: </p>
            <ul>
              <li>Account details can be obtained using a standard report.</li>
              <li>Household details can be obtained using a custom report created on the Account
                Contact Relationship object.</li>
              <li>For business and personal relationships, create separate reports on the
                Account-Account Relationship and Contact-Contact Relationship objects.</li>
              <li>Cases, Activities, and Users can be obtained using a standard report.</li>
              <li>Many managed custom objects, such as EHR objects, Candidate Patient, Provider,
                Program Patient Affiliation, Program Patient Summary, Problem, and Case, can be
                exported via standard reports.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>