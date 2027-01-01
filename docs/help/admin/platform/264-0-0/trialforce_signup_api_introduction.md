---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e86e6ebbd4b301247d528f1719957656f6028a0b1b2ebfd94d6bc695950f096b
title: Sign-Ups Using the API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/trialforce_signup_api_introduction.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.trialforce_signup_api_introduction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ace7e39fd564b3107670730960d6d06d41c12df54f522603337137fe4cdfbc42
description: Use API calls to the SignupRequest object to create sign-ups for prospective customers.
products:
  - Salesforce Platform
release: "264"
---
# Sign-Ups Using the API

Use API calls to the SignupRequest object to create sign-ups for prospective customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d361e37">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d361e37 ">To create or view sign-up requests:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d361e37 ">SignupRequest API</td>

        </tr>
      </tbody>
    </table>

Using API calls to the SignupRequest object, you can collect and analyze detailed information on all sign-ups from your business organization. You have control over the sign-up process and enhanced visibility into your prospective customers. For example, you can:

- Run reports and collect metrics, such as the number of sign-ups per day or the number of sign-ups in different countries.
- Customize the SignupRequest object to add fields of special interest to your company.
- Create triggers to initiate specific actions, such as send an email notification when a new sign-up request is made.
- Enable sign-ups from a wide range of client applications and devices, so you have more channels for customer acquisition.

For more information on working with objects, see the [Object Reference for Salesforce and Lightning Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm).

- **[Create a Signup Request](https://help.salesforce.com/s/articleView?id=platform.signup_request_new.htm&release=264.0.0&type=5)**  
    The Signup Requests tab displays the signup requests home page.
- **[Signup Request Details](https://help.salesforce.com/s/articleView?id=platform.signup_request_details.htm&release=264.0.0&type=5)**  
    From the Signup Request detail page you can delete and clone signup requests.