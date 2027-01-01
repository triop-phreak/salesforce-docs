---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e56d9a07c8a648083c1357de4326dccb76cfe4634cb02ef3ff5b8421f1919b
title: Prerequisites for Educational Characteristics Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prereqs_for_educhars_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prereqs_for_educhars_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12709e0d914d9fa78e7bf69530b945b63f9cf4ad54115091dc7f8c11b7e2252f
description: Before you create educational characteristics and requirements for enrollment eligibility, set up Course Search and Registration.
products:
  - Education
release: "264"
---
# Prerequisites for Educational Characteristics Configuration

Before you create educational characteristics and requirements for enrollment eligibility, set up Course Search and Registration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74712e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74712e71 ">To turn on Advanced Academic Operations and set up Course Search and
              Registration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74712e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74712e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74712e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

1. [Turn on Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.").
    
    Advanced Academic Operations is required for Course Registration.
2. [Set up Course Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_search.htm&release=264.0.0&type=5 "To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.").
    
    Course Search is a necessary prerequisite for Course Registration.
3. [Set up Course Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_registration.htm&release=264.0.0&type=5 "To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.").
    
    Educational characteristics define attributes for students to determine eligibility for course registration.
4. Make the necessary objects available to Experience Cloud users.
    
    [Set your external organization-wide sharing defaults](https://help.salesforce.com/s/articleView?id=platform.security_owd_external_setting.htm&type=5&language=en_US) to give Experience Cloud users Public Read access to these objects.
    
    - Educational Characteristic
    - Educational Characteristic Type
    - Educational Characteristic Assignment
    - Educational Characteristic Requirement
    - Educational Characteristic Requirement Assignment
    - Educational Characteristic Requirement Relationship