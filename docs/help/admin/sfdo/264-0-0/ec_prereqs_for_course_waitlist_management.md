---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a3fa64748eb1b8964f80478719b2767231fe9419bd44b765f56fdb3479e631
title: Prerequisites for Course Waitlist Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prereqs_for_course_waitlist_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prereqs_for_course_waitlist_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cace4112602364109d39791a4657de2b8b63cd932901847bdf16ad1c3b79053a
description: To offer waitlists for course sections in the Course Search and Registration portal, set up Course Search and Registration.
products:
  - Education
release: "264"
---
# Prerequisites for Course Waitlist Management

To offer waitlists for course sections in the Course Search and Registration portal, set up Course Search and Registration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37668e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37668e71 ">To turn on Advanced Academic Operations and set up Course Search and
              Registration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37668e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37668e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37668e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

1. [Turn on Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.").
    
    Advanced Academic Operations is required for Course Registration.
2. [Set up Course Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_search.htm&release=264.0.0&type=5 "To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.").
    
    Course Search is a necessary prerequisite for Course Registration.
3. [Set up Course Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_registration.htm&release=264.0.0&type=5 "To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.").
    
    Course Registration is necessary to offer waitlists for courses.