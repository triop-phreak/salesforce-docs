---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63811ad792ba6aec139db5007065b53cb01513bb9b05f217ce00b020b8592c07
title: Thresholds for Service Statuses on the Trust Status Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/service_thresholds.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.service_thresholds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 105415f174ddfe8d9fc5998c8d44a5a46620c8b8263895426586a98290d2dbab
description: The thresholds for performance degradations and service disruptions vary depending on the affected Salesforce service.
products:
  - Cross Cloud
release: "264"
---
# Thresholds for Service Statuses on the Trust Status Site

The thresholds for performance degradations and service disruptions vary depending on the affected Salesforce service.

Here’s a list of the Salesforce services and their respective thresholds.

## Salesforce Services

Services include Sales Cloud, Service Cloud, Experience Cloud, Chatter, Lightning Platform, Site.com, and Database.com, along with Financial Services Cloud, Health Cloud, IoT Explorer, Analytics, Salesforce Quote-to-Cash, and Work.com.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trust_status-264-0-0-production-enus/66911938-6f26-4af0-8fe4-cfc763cf06c2/images/icon_note.png)

Note For services not listed here, we post updates to [status.salesforce.com](https://status.salesforce.com/) when monitoring shows multi-customer impacting situations. Issues impacting customers can vary due to different dependencies and incident classifications, and we consider this when we communicate incidents.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e56">Service Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e59">Performance Degradation</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e62">Service Disruption</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e56 ">
              <strong>Core App Service</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e59 ">Average page response times are more than 500 milliseconds for more than 5
              consecutive minutes.</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e62 ">
              <ul>
                <li>
                  <p>Users can’t log in.</p>
                </li>

                <li>
                  <p>Average page response times for the application are more than 60 seconds for
                    more than 5 consecutive minutes.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e56 ">
              <strong>Salesforce Chat</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e59 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e62 ">
              <ul>
                <li>
                  <p>Users can’t log in to Salesforce Chat.</p>
                </li>

                <li>
                  <p>Active users can’t start a new Salesforce Chat</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e56 ">
              <strong>Search</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e59 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e62 ">
              <ul>
                <li>
                  <p>Search indexing is delayed by more than 15 minutes.</p>
                </li>

                <li>
                  <p>Search response times are more than 3 seconds for more than 5 consecutive
                    minutes.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e56 ">
              <strong>Analytics</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e59 ">Query response times across dashboards are timed out for more than 10
              consecutive minutes.</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e62 ">
              <ul>
                <li>
                  <p>Users can’t log in to Analytics.</p>
                </li>

                <li>
                  <p>Active users can’t upload or process data.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e56 ">
              <strong>CPQ AND BILLING</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e59 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e62 ">Core App services are available, but contracts, estimate calculation and
              document generation Service Unavailable.</td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e56 ">
              <strong>Einstein Bots</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e59 ">Sometimes users are unable to launch a bot and are routed to a live
              representative or agent, if configured and available.</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e62 ">Bots can be unreachable and users can be routed to a live representative or
              agent, if configured and available.</td>

          </tr>
        </tbody>
      </table>

## Marketing Cloud

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e240">Service Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e243">Performance Degradation</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e246">Service Disruption</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e240 ">
              <strong>Marketing Cloud Core App Service</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e243 ">Average application response time is more than 30 seconds for more than 5
              consecutive minutes.</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e246 ">
              <ul>
                <li>
                  <p>Users can’t access the application.</p>
                </li>

                <li>
                  <p>Average page response times for the application are more than 60 seconds for
                    more than 5 consecutive minutes.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e240 ">
              <strong>Marketing Cloud Login</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e243 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e246 ">
              <ul>
                <li>
                  <p>Users can’t log in.</p>
                </li>

                <li>
                  <p>Average login response times to the application are more than 60 seconds for
                    more than 5 consecutive minutes.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e240 ">
              <strong>Marketing Cloud REST API</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e243 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e246 ">Users can’t access the API.</td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e240 ">
              <strong>Marketing Cloud SOAP API</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e243 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e246 ">Users can’t access the API.</td>

          </tr>
        </tbody>
      </table>

## B2C Commerce Cloud

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e363">Service Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e366">Performance Degradation</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d756e369">Service Disruption</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e363 ">
              <strong>B2C Core App</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e366 ">
              <ul>
                <li>
                  <p>Average page response times are more than 500 milliseconds for more than 5
                    consecutive minutes.</p>
                </li>

                <li>
                  <p>API response times are more than 300 milliseconds.</p>
                </li>

              </ul>
            </td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e369 ">
              <ul>
                <li>
                  <p>End users can’t access the customer’s commerce site.</p>
                </li>

                <li>
                  <p>Average page response times for active users are more than 3 seconds for more
                    than 5 consecutive minutes.</p>
                </li>

                <li>
                  <p>Users can’t access the OCAPIs.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e363 ">
              <strong>Cart Service</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e366 ">
              <ul>
                <li>
                  <p>Average cart page response times are more than 500 milliseconds for more than
                    5 consecutive minutes. </p>
                </li>

                <li>
                  <p>API response times are more than 300 milliseconds.</p>
                </li>

              </ul>
            </td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e369 ">
              <ul>
                <li>
                  <p>End users can’t add items to their carts. </p>
                </li>

                <li>
                  <p>Users can’t access the cart API.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e363 ">
              <strong>Account Manager</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e366 ">Average account manager page response times are more than 500 milliseconds for
              more than 5 consecutive minutes. </td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e369 ">Business users can’t log in.</td>

          </tr>
          <tr class="">
            <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e363 ">
              <strong>eCDN</strong>
            </td>

            <td data-label="Performance Degradation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e366 ">&nbsp;</td>

            <td data-label="Service Disruption" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d756e369 ">Content is delivered directly from the customer’s commerce site, not that
              site’s content delivery network (CDN).</td>

          </tr>
        </tbody>
      </table>