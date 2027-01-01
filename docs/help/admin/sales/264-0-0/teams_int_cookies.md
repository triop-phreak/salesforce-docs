---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56f9d43aad49ab56318e47e145728f7bc23c17c97b89d474ebafdf5b90234322
title: Integration for Microsoft Teams Cookies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teams_int_cookies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teams_int_cookies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 339ed0ae74c291d929fdce9b929dac12008479fc87a2974a5d9e5c3cd11851b6
description: The integration with Microsoft Teams uses cookies to establish and identify unique user sessions for increased security.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Integration for Microsoft Teams Cookies

The integration with Microsoft Teams uses cookies to establish and identify unique user sessions for increased security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and Service Cloud in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The integration uses cookies to maintain data access during a session.

The following table describes the cookies that Salesforce collects for the integration. These cookies are required for the app to work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.95164410058027%">
          <col style="width:19.342359767891683%">
          <col style="width:27.079303675048354%">
          <col style="width:28.62669245647969%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78815e82">Cookie Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78815e85">Duration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78815e88">Cookie Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78815e91">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Cookie Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e82 ">sessionId</td>

            <td data-label="Duration" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e85 ">Session</td>

            <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e88 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e91 ">Identifies a user’s unique session of the app for login, authentication, and data
              purposes. Each time a user logs in, a different session ID is created so information is
              stored and passed between the client and server for that session only.</td>

          </tr>
          <tr class="">
            <td data-label="Cookie Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e82 ">sessionId-legacy</td>

            <td data-label="Duration" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e85 ">Session</td>

            <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e88 ">Required (in older clients and browsers only)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78815e91 ">
              <p>Used if a client or browser doesn’t support SameSite=None and Secure attributes
                together. If those attributes are supported, the integration uses sessionId instead.
              </p>
              <p style="margin-bottom:0;">Identifies a user’s unique session of the app for login, authentication, and data
                purposes. Each time a user logs in, a different session ID is created so information is
                stored and passed between the client and server for that session only.</p>
            </td>

          </tr>
        </tbody>
      </table>