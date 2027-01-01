---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e452d937cd1050e5d08dc5cfc042384e8ffafe8bfa76beb1ab72972e6336ccab
title: Dynamic Applications Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_dynamic_application_data_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_dynamic_application_data_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f9dad9ebe3a61f383d8d057356a8992c254adb4670f16b648156390219cda9d
description: The New Application window shows up to four picklist fields, depending on your selections in the design attributes panel. Options in all picklists except Student are based on filtering the Program Term Application Timeline (PTAT) record.
products:
  - Education
release: "264"
---
# Dynamic Applications Data Sources

The New Application window shows up to four picklist fields, depending on your selections in the design attributes panel. Options in all picklists except Student are based on filtering the Program Term Application Timeline (PTAT) record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Only the Application Types, Academic Terms, or Learning Programs that are associated with a PTAT can appear as picklist options on the New Application window.

To send picklist options to the fields on the New Application window, a PTAT must have:

- A related Academic Term record with the Active field set to true
- A related Learning Program record with the Active field set to true
- A related Application Timeline where:
    
    - The Application Open Date field has a value that's less than the current date
    - The Application Close Date field is blank or has a value that's greater than the current date

Qualified PTATs are filtered based on the user's selections on the New Application window.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146039e80">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146039e83">Data Source Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e80 ">Student</td>

            <td data-label="Data Source Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e83 ">
              <p>This picklist is available to applicants only
                if the New Application window is configured to use
                Proxy mode. Proxy mode enables users to apply on
                behalf of others or themselves. Data comes from
                the Contact records related to the running user’s
                Account.</p>
              <p style="margin-bottom:0;">In Self mode, the Student picklist doesn’t
                appear and application details populate based on
                the running user’s Contact ID, Name, and Email
                values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e80 ">Application Type (or Academic
              Level)</td>

            <td data-label="Data Source Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e83 ">This picklist shows all possible values
              found in the Academic Level field of the Learning
              Programs related to qualified PTATS.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e80 ">Academic Term</td>

            <td data-label="Data Source Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e83 ">This picklist shows the name and ID of the
              Academic Terms related to the PTATs that are
              associated with the Application Type that the user
              selected.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e80 ">Learning Program</td>

            <td data-label="Data Source Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d146039e83 ">This picklist filters qualified PTATs by
              the chosen Academic Level and Academic term. It
              shows the related Learning Programs’ names and
              related Application Timelines’ Application
              Category values in the form of “[Learning Program
              Name] - [Application Category].” For example,
              “Bachelor of Arts - Regular Decision”.</td>

          </tr>
        </tbody>
      </table>