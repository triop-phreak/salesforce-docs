---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e6b43cdf9656d74d02f7f719bf8f371b962aee02ea58f213f93c364ed7bfae1
title: Data 360 Limits and Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_limits_and_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b84781d8011eabe070e262f9af411c5f072eb09ee0708e10bc1ffb56a8bb640f
description: Guidelines define best practice recommendations to optimize your adoption of Data 360 for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Since Data 360 is built to scale, some limits can be adjusted to meet your business needs. Work with your account executive to find a solution that meets your goals.
products:
  - Data 360
release: "264"
---
# Data 360 Limits and Guidelines

Guidelines define best practice recommendations to optimize your adoption of Data 360 for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Since Data 360 is built to scale, some limits can be adjusted to meet your business needs. Work with your account executive to find a solution that meets your goals.

Some limits and guidelines vary by edition or org type, such as when using Data 360 in a Developer org. For limits and guidelines related to Data 360 in a Developer org, see [Developer Edition Limits and Guidelines for Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_dev_ed.htm&type=5&language=en_US). Limits that aren't designated as hard limits indicate the point at which exceeding the limit may negatively impact performance, functionality, or usability. Hard limits, on the other hand, can't be exceeded in a regularly provisioned org. Contact your Account Executive to request an increase of the hard limit where indicated.

For limits related to Data 360 Reports, see [Data 360 Reports and Dashboards: Limits and Limitations](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_limits.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Some limits, guidelines, and usage billing calculations differ depending on your org’s license.

For billing information, refer to this additional document if your Data 360 org is operating under a Data Cloud license.

- [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&release=264.0.0&type=5 "Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.")

Refer to these documents instead if your Data 360 org is operating under a Customer Data Platform license.

- [Customer Data Platform Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_cdp.htm&release=264.0.0&type=5 "Guidelines define best practice recommendations to optimize the adoption of Data 360 by Customer Data Platform customers for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. This article is about the legacy Customer Data Platform license, which is no longer available for purchase.")
- [Customer Data Platform Billable Usage Calculations](https://help.salesforce.com/s/articleView?id=data.c360_a_billing.htm&release=264.0.0&type=5 "Previously named Customer Data Platform orgs are billed based on contracted entitlements. Understanding which usage is included for billing helps you make data management decisions.")

Contact your account executive if you aren’t sure which documents apply to you.

## General Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.879271070615037%">
          <col style="width:22.779043280182236%">
          <col style="width:22.779043280182236%">
          <col style="width:27.5626423690205%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e130">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e133">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e136">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e139">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Location of data storage</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>To determine the location of your instance, refer to the Infrastructure &amp;
                  Sub-processors sections of <a href="https://www.salesforce.com/company/legal/trust-and-compliance-documentation/" target="_blank">Trust and Compliance Documentation</a></li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Number of Data Cloud permission set licenses</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>200,000 <span>Data 360</span> permission sets</li>

                <li>200,000 additional Data Cloud Data Aware Specialist permission sets</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">
              <p>Learn about <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&amp;release=264.0.0&amp;type=5" title="A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Depending on your license, there are several standard permission sets provided for Data 360. The Salesforce admin assigns permission sets to users. We don’t recommend creating a custom permission set for Data 360 access, however you can combine the permissions sets with other Salesforce permission sets.">Data 360 Standard Permission Sets</a>,
                <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Permission Set Considerations</a>, and <a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_general.htm&amp;type=5&amp;language=en_US" target="_blank">Salesforce Features and Edition
                  Allocations</a>.
              </p>
              <p style="margin-bottom:0;">Contact your Account Executive to adjust this
                limit.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Number of data spaces</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>Depends on the number of licenses purchased</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">Learn more about licenses in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank"><u><span>Data 360</span> Standard Editions
                  and Licenses</u></a> and <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_feature_availability.htm&amp;type=5&amp;language=en_US" target="_blank">Feature Availability in <span>Data 360</span>
                and Customer Data Platform</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Data Spaces permission sets</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>1 per data space</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">
              <p>Data spaces permission sets can’t be included in permission set groups.</p>
              <p style="margin-bottom:0;">Data
                spaces permissions sets aren’t counted against the Number of <span>Data 360</span> Permission Set Licenses limit.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Unsupported features</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>Data Kits: Marketing Cloud Engagement data streams aren’t installable</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Unsupported orgs</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>Professional Edition orgs</li>

                <li>Government Cloud</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e130 ">Number of Data Cloud One connections</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e133 ">
              <ul>
                <li>Depends on the number of licenses purchased. There is no defined maximum limit
                  on the number of connections. However, the included number of connections varies
                  according to your home org consumption type:<ul>
                    <li>3 included for every home org using <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Data Services
                          consumption.</u></a></li>

                    <li>10 included for every home org using <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Flex Credits
                          consumption</u></a>.</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e136 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e139 ">To raise this limit, use Your Account to add a Data Cloud One Additional
              Connection license to your home org for each additional connection. Learn more about
              licenses in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Data Cloud Standard Editions and
                  Licenses</u></a></td>

          </tr>
        </tbody>
      </table>

## Activation Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.7027027027027%">
          <col style="width:22.522522522522525%">
          <col style="width:22.522522522522525%">
          <col style="width:27.25225225225226%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e407">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e410">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e413">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e416">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Scheduled activation publish frequency for standard segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>Minimum: 12 hours</li>

                <li>Maximum: 24 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">
              <p>Activation frequency is tied to the segment publish frequency for standard
                segments.</p>
              <p style="margin-bottom:0;">Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_activations_publish_history.htm&amp;type=5&amp;language=en_US" target="_blank">Review Publish History of Your
                  Activation</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Scheduled activation publish frequency for rapid segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>Minimum: 1 hour</li>

                <li>Maximum: 4 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">Activation frequency is tied to the segment publish frequency for rapid
              segments.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Total number of attributes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">Learn more about attributes in
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_add_activation_target.htm&amp;type=5&amp;language=en_US" target="_blank">Create Activation for a Segment</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Number of segments to an activation target</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">Each segment can be sent to an activation target one time. Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_add_activation_target.htm&amp;release=264.0.0&amp;type=5" title="After you create a segment in Data 360, you can publish it to an activation target.">Create Activation for
                a Segment</a>. </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Total number of activation targets</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>300</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">An activation target is information stored for a given activation platform,
              which is the location that a segment’s data is being sent to during the activation
              process.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Total number of activations</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>No set limit</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">There’s no limit on how many of your activations can have.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Total number of activations with related attributes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>No set limit</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">There’s no limit on how many of your activations can have related attributes.
              Although, there's a limit in CDP. Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_cdp.htm&amp;type=5&amp;language=en_US" target="_blank">Customer Data Platform Guidelines and
                Limits</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Total number of related attributes per activation</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>300 across no more than 4 data model objects in the same path</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_considerations_for_related_attributes.htm&amp;release=264.0.0&amp;type=5" title="Related attributes are data fields that belong to data model objects (DMO) connected to your primary or activation DMO. These attributes help you access information from other objects that are linked through a defined relationship path. There’s a direct relationship with the DMO, related attributes, and the filters you can apply.">Considerations for Selecting Related Attributes in Data 360 Activations</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Maximum records in a segment with related attributes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>150 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">If the segment has more than 150 million records and contains related
              attributes when you publish, the segment doesn’t activate. Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_considerations_for_related_attributes.htm&amp;release=264.0.0&amp;type=5" title="Related attributes are data fields that belong to data model objects (DMO) connected to your primary or activation DMO. These attributes help you access information from other objects that are linked through a defined relationship path. There’s a direct relationship with the DMO, related attributes, and the filters you can apply.">Considerations for Selecting Related Attributes in Data 360 Activations</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Maximum levels away from the Activation Membership DMO with related
              attributes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">Choose attributes from DMOs 5 levels away from your selected Activation
              Membership DMO. Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_considerations_for_related_attributes.htm&amp;release=264.0.0&amp;type=5" title="Related attributes are data fields that belong to data model objects (DMO) connected to your primary or activation DMO. These attributes help you access information from other objects that are linked through a defined relationship path. There’s a direct relationship with the DMO, related attributes, and the filters you can apply.">Considerations for Selecting Related Attributes in Data 360 Activations</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Maximum number of related attribute records selected</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">Select the number of records sent for a given attribute in your activation
              payload.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Number of ad audience activations to ad audience partners</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>Total number of contracted Ad Audiences entitlements</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">
              <p>Ad audience activations are available for purchase. One Ad Audience entitlement
                allows a customer to activate one segment or DMO to an Ad Audience partner platform.
              </p>
              <p>For the list of Ad Audience partners for segment activations, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_segment_activations.htm&amp;type=5&amp;language=en_US" target="_blank">Segment Activations to Ad Audiences Partner
                  Platforms</a>.</p>
              <p style="margin-bottom:0;">For the list of Ad Audience partners for CAPI
                activations, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_capi_activations.htm&amp;type=5&amp;language=en_US" target="_blank">Conversion API (CAPI) Activations to Ad Audiences
                  Partner Platforms</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e407 ">Maximum number of characters for file storage activation</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e410 ">
              <ul>
                <li>200</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e413 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e416 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## AI Models (formerly Einstein Studio) Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.293172690763047%">
          <col style="width:20.08032128514056%">
          <col style="width:20.08032128514056%">
          <col style="width:36.54618473895582%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e822">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e825">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e828">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e831">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Clustering Models (Beta): Number of fields allowed for training</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>Minimum: 3</li>

                <li>Maximum: 50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Clustering Models (Beta): Number of text and date fields allowed for
              training</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Clustering Models (Beta): Number of rows required for training</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>Minimum: 400</li>

                <li>Maximum: 20 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Connected Models (Bring Your Own Model (BYOM)): Maximum number of input
              variables for an AI model per tenant</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Models (Created From Scratch): Maximum number of input variables for an
              AI model per tenant</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Legacy Models Only (Created From Scratch): Numeric variables are
              considered continuous fields</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">&nbsp;</td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <a name="c360_a_limits_and_guidelines__image_yv2_njg_s2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" id="c360_a_limits_and_guidelines__image_yv2_njg_s2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Models (Created From Scratch): Number of unique categories per model
              variable</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 "><a name="c360_a_limits_and_guidelines__ul_uml_wdq_q2c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_uml_wdq_q2c">
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 "><a name="c360_a_limits_and_guidelines__image_wsw_wdq_q2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" id="c360_a_limits_and_guidelines__image_wsw_wdq_q2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span></td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">
              <p>If a text variable has more than 100 unique categories, the top 100 (ranked by
                occurrence) will remain unique. Any remaining categories are grouped into an "Other"
                category. Null values in <strong class="uicontrol">Date</strong>, <strong class="uicontrol">Date
                  Time</strong>, and <strong class="uicontrol">Text</strong> variables are grouped into a
                separate "Null" category. </p>
              <p>Missing numeric values are placed in an "Unspecified"
                category.</p>
              <p style="margin-bottom:0;">While the category limit is 100 based on data provided, it's
                possible to have 102 categories.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Models (Created From Scratch): Minimum number of occurrences required to
              consider a single text value as unique for model training</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 "><a name="c360_a_limits_and_guidelines__ul_cld_s2q_q2c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_cld_s2q_q2c">
                <li>25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 "><a name="c360_a_limits_and_guidelines__image_k54_s2q_q2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" id="c360_a_limits_and_guidelines__image_k54_s2q_q2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span></td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Models (Created From Scratch): Minimum number of rows</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>400</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Models (Created From Scratch): Maximum number of rows</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>20 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">For the XGBoost algorithm, we automatically use a representative sample of only
              5 million rows from the 20 million provided.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">Custom Models (Created From Scratch): Maximum number of concurrent model
              training jobs per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 "><a name="c360_a_limits_and_guidelines__ul_rx2_z2q_q2c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_rx2_z2q_q2c">
                <li>2</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">Any additional model training jobs remain queued until a job opens up.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">All Predictive Models: Maximum number of active prediction jobs per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">All Predictive Models: Maximum number of active models</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>2000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e822 ">All Predictive Models: Maximum number of rows for each inference request to an
              external provider</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e825 ">
              <ul>
                <li>200</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e828 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e831 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Calculated Insights Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.894736842105264%">
          <col style="width:21.052631578947366%">
          <col style="width:21.052631578947366%">
          <col style="width:28.000000000000004%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1213">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1216">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e1219">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1222">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">How often calculated insights are processed </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>System managed: Multiple times a day</li>

                <li>Scheduled: Users can configure a schedule that best meets their needs</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">
              <p>System managed calculated insights are automatically converted to scheduled
                calculated insights when the calculated insight is edited.</p>
              <p style="margin-bottom:0;">With schedules, users
                can pick a start date, time, and frequency for processing calculated insights. A
                calculated insight won't run if there are no changes to source data, object
                mappings, or configurations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum number of times a calculated insight can be manually processed in any
              24-hour period</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>30 per calculated insight</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum calculated insight execution time</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>2 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">
              <p>Insights that run for longer than 2 hours may be terminated by the system.</p>
              <p style="margin-bottom:0;">If
                a calculated insight runs for longer than two hours, review your data shape and
                optimize it. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum number of nested calculated insights</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>4</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">Refers to how many existing insights you can use within a new insight.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum number of dimensions per calculated insight</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">A dimension contains a qualitative value, such as a product name, date, or
              profile ID.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum number of measures per calculated insight</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">A measure is a quantitative aggregated value, such as an average or total
              amount.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Total number of calculated insights per tenant</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>300</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">
              <p style="margin-bottom:0;">This limit includes calculated insights in active, inactive, and draft
                statuses.</p>
              <p style="margin-bottom:0;">A tenant is a specific org or instance in Salesforce. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum number of real-time insights</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">Real-time insights can only be built from real-time data graphs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1213 ">Maximum number of real-time insight fields (dimensions and measures)</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1216 ">
              <ul>
                <li>15</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1219 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1222 ">
              <p>This limit is for the total number of dimensions and measures in the real-time
                insight.</p>
              <p style="margin-bottom:0;">The primary key for the root node of the real-time data graph will
                automatically be added to the real-time insight and can’t be removed. This
                dimension will count as one of your max fields. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Code Extension Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.879271070615037%">
          <col style="width:22.779043280182236%">
          <col style="width:22.779043280182236%">
          <col style="width:27.5626423690205%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1496">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1499">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e1502">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1505">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1496 ">Maximum custom code deployment package size (zipped)</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1499 ">
              <ul>
                <li>5 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1502 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1505 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1496 ">Maximum runtime (duration) of a custom function before it’s canceled by the
              system</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1499 ">
              <ul>
                <li>5 minutes </li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1502 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1505 ">Functions that run longer than 5 minutes are canceled and return a failed
              status. This limit applies to the function's active execution time, excluding
              standby time.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1496 ">Maximum runtime (duration) of a custom script before it's canceled by the
              system</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1499 ">
              <ul>
                <li>12 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1502 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1505 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1496 ">Retention period of custom code logs stored in a DLO</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1499 ">
              <ul>
                <li>2 years</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1502 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1505 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1496 ">Maximum number of external callout requests per named credential</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1499 ">
              <ul>
                <li>6,000 requests per minute</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1502 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1505 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data Actions Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.04201680672269%">
          <col style="width:21.008403361344538%">
          <col style="width:21.008403361344538%">
          <col style="width:27.941176470588236%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1669">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1672">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e1675">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1678">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1669 ">Total number of data actions per tenant</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1672 ">
              <ul>
                <li>200</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1675 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1678 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1669 ">Total number of data action targets per tenant</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1672 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1675 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1678 ">This limit is enforced by the UI.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1669 ">Total number of rules per data action</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1672 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1675 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1678 ">Refers to the number of filter rules in a data action definition.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1669 ">Maximum number of data graph profile records for enrichment</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1672 "><a name="c360_a_limits_and_guidelines__ul_xcn_j4l_d2c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_xcn_j4l_d2c">
                <li>10 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1675 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1678 ">Refers to the maximum number of data graph records that you can enrich with the
              primary object.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1669 ">Total number of real-time data actions per real-time data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1672 "><a name="c360_a_limits_and_guidelines__ul_ccl_k4l_d2c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_ccl_k4l_d2c">
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1675 ">
              <a name="c360_a_limits_and_guidelines__image_wgt_l4l_d2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" id="c360_a_limits_and_guidelines__image_wgt_l4l_d2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1678 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data Explorer Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.824833702882486%">
          <col style="width:22.172949002217297%">
          <col style="width:22.172949002217297%">
          <col style="width:26.82926829268293%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1837">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1840">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e1843">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1846">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1837 ">Total number of columns queried at a time</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1840 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1843 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1846 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1837 ">Total number of rows displayed per page</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1840 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e1843 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1846 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data Federation Guidelines and Limits

   
| Feature or Function | Guidelines and Limits | Hard Limit? | Additional Information and Resources |
| --- | --- | --- | --- |
| Maximum number of external data lake objects (DLOs) per org | See [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&release=264.0.0&type=5 "Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.") |   | A limit on the number of external DLOs hasn’t been defined. Usage of external DLOs can impact billing. |

## Data Graphs Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.145359019264447%">
          <col style="width:17.513134851138354%">
          <col style="width:17.513134851138354%">
          <col style="width:37.828371278458846%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1996">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e1999">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e2002">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2005">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of data graphs per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 25</li>

                <li>Real-time data graph: 25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of draft data graphs per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 5</li>

                <li>Real-time data graph: 5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Scheduled data graph refreshes per day </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 1<p>You can change this default setting</p>
                </li>

                <li>Real-time data graph: 24</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">
              <p>Standard data graphs can be set to refresh automatically every 30 minutes, four
                hours, daily, weekly, or monthly. You can also refresh them manually whenever you
                want.</p>
              <p style="margin-bottom:0;">Real-time data graphs refresh instantly for active sessions. The lakehouse
                version of the real-time data graph refreshes every 1 hour.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of JSON records that each data graph supports</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 200 million</li>

                <li>Real-time data graph: 100 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Including more records in a data graph impacts data graph refresh times and
              query response times.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum size of a real-time data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>200 KB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 "> </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Performance may degrade if the size of the data graph exceeds 200 KB. This can
              affect refresh times and query response speeds.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of objects per data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 25</li>

                <li>Real-time data graph: 25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">The data graph’s primary data model object, related data model objects, and
              calculated insights count toward this limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of fields per data model object that can be included in a data
              graph </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 50</li>

                <li>Real-time data graph: 50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Primary key, foreign key, and key qualifier fields aren’t included in this
              limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of measures per calculated insight that can be included in a
              data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 5</li>

                <li>Real-time data graph: 5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of total fields and measures that can be included in a data
              graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 200</li>

                <li>Real-time data graph: 200</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Primary key, foreign key, and key qualifier fields aren’t included in this
              limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of engagement events in a data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">The effective maximum limit on engagement events in a data graph is the lesser
              of the number of events or age of the event.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum age of engagement data included in a data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 30 days (720 hours)</li>

                <li>Real-time data graph: 30 days (720 hours)</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">The effective maximum limit on engagement events in a data graph is the lesser
              of the number of events or age of the event.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of levels that data model objects (DMO) can be nested below the
              primary DMO in a data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 5</li>

                <li>Real-time data graph: 5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Levels are represented as a tree structure in the data graphs editor. The
              nesting tree including the primary DMO can have a total of 6 levels.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of records included per DMO</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 1,000</li>

                <li>Real-time data graph: 1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">The default limit is 100 records for sorting records per DMO in a data graph.
              You can adjust this limit up to 1,000 records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of secondary lookup fields per data graph</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Standard data graph: 3</li>

                <li>Real-time data graph: Not supported</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Select up to three text or number fields on participating DMOs as
              secondary-indexed fields to enable non-primary-key lookups.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Maximum number of data graph records returned per secondary lookup
              query</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">Results aren’t paginated. Use fields with highly selective values, such as
              email address, to stay within this limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1996 ">Number of child records per related DMO for adhoc filters</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e1999 ">
              <ul>
                <li>Default: 100</li>

                <li>Maximum: 1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2002 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2005 ">The default is 100 child records for each related DMO. You can increase the
              limit up to 1,000.</td>

          </tr>
        </tbody>
      </table>

## Data Ingestion Guidelines and Limits

**General**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2495">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2498">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e2501">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2504">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Maximum number of fields per data stream</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li>1,050</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Maximum number of fields of a single type in a data stream</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li>800</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Total number of CRM custom objects</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;release=264.0.0&amp;type=5" title="Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.">Data Services Billable Usage Types for Data 360</a></td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">This limit applies to the number of custom objects ingested from each connected
              CRM org.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Total number of CRM orgs that can be connected to <span>Data 360</span></td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li>No limit</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Total number of data models</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li> 7,500</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Total number of data streams</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li> 5,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Total number of data lake objects (DLOs)</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li>5,000 </li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">This limit applies to data lake objects created as part of data streams or in a
              standalone manner.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Total Number of Marketing Cloud Personalization (Interaction Studio) datasets
              per instance</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li>5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2495 ">Maximum number of rows for a Marketing Cloud Engagement Data Extension full
              extract</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2498 ">
              <ul>
                <li>100 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2501 ">
              <a name="c360_a_limits_and_guidelines__image_qtn_f4q_vcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" id="c360_a_limits_and_guidelines__image_qtn_f4q_vcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2504 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

**GCS, Azure, and S3 Bulk Ingestion**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.05507745266781%">
          <col style="width:17.21170395869191%">
          <col style="width:17.21170395869191%">
          <col style="width:37.52151462994836%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2758">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2761">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e2764">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e2767">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Optimal number of file rows when creating S3 data streams</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">When creating an S3 data stream, you may need to use a file smaller than the
              data you’d like to ingest. The smaller file should contain the same headers and
              about 1,000 rows. Once the data stream is created, larger files can be placed within
              the file path, maintaining that they fall within set limits.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Optimal size per CSV file </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>500 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">Sometimes, particularly for Day 0 loads, it’s necessary to move
              large data volumes. The two parameters maximum file size and maximum files per
              scheduled run aren’t intended to be stretched to their respective maximums
              concurrently. Rather consider some tradeoffs between the two extremes and refer to
              the other limit guidelines for more context. </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Optimal size per Parquet file </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>50 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum number of files per scheduled run</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum size per uncompressed CSV file</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>200 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum size per compressed CSV file</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>250 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">Compressed CSV files aren’t splittable, meaning that they don't allow for
              parallel processing and their usage is therefore discouraged. If sending in a
              compressed file, it must be a single file per zip.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum size per uncompressed parquet file</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>200 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">We recommend you to use the parquet compression capabilities to reduce file
              size.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum size per compressed parquet file</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>100 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">Compressed parquet files are splittable and support parallel processing of
              ingestion. There are several native compression options. Learn more about supported
              compression formats in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&amp;release=264.0.0&amp;type=5" title="Data 360 supports various files and compression formats for your data stream sources.">Supported File Formats in Data 360</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum data size for upsert</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>50 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">
              <p>When a data stream is on upsert, it’s best not to exceed a 50-GB aggregate
                across all files in the single run. This number is strongly influenced by the number
                of distinct data dates present in the table, the overall size of the table, and
                several other factors such as the number of columns. As these variable inputs
                increase you may experience performance degradation.</p>
              <p style="margin-bottom:0;">For larger target tables and
                larger upsert ingestions, we strongly recommend using engagement tables and
                selecting an engagement date field that contains many distinct dates. Not using
                engagement nor selecting a high cardinality date field may cause performance
                degradation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum data size for full refresh</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>1,000 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">Data size is the sum of all file sizes for a single datastream job. When a data
              stream is set for full refresh, it’s best not to exceed 1000 GB for all files in a
              single run. This number is strongly influenced by the number of distinct data dates
              present in the table, the overall size of the table, and several other factors such
              as the number of columns. As these input variables increase you may experience
              performance degradation.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2758 ">Maximum number of characters for a single cell</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2761 ">
              <ul>
                <li>70,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e2764 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e2767 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

**Local File Upload**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.05507745266781%">
          <col style="width:17.21170395869191%">
          <col style="width:17.21170395869191%">
          <col style="width:37.52151462994836%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3032">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3035">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e3038">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3041">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Maximum number of characters for a single cell in a local file upload</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li>70,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Supported delimiters</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li>We currently only support the comma (,) delimiter.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Header row requirements</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li>CSV files require a header row name for every field. This requirement is the
                  same format as what's used for Cloud Drive uploads.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Unsupported refresh of data streams</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li>A data stream created from a local file upload can't be automatically
                  refreshed. You can upload a new file to refresh your data.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Maximum number of data streams created from a local file upload</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Unsupported file or column names</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li>File or column names with multi-byte characters aren't supported.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3032 ">Primary key limitations</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3035 ">
              <ul>
                <li> The primary key must have a value.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3038 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3041 ">Primary key uniqueness isn’t enforced for local CSV file uploads. For best
              results, verify that your primary key column is unique before uploading.</td>

          </tr>
        </tbody>
      </table>

**SFTP Ingestion**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.05507745266781%">
          <col style="width:17.21170395869191%">
          <col style="width:17.21170395869191%">
          <col style="width:37.52151462994836%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3257">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3260">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e3263">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3266">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum size per file</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>2 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d221509e3266 ">The SFTP Connector can load up to 1,000 files that are less than 2
              GB but totaling no more than 30 GB per data stream run. If you have more data, you
              can use upsert mode for consecutive runs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum number of files included in a scheduled run</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum data per data stream run</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>30 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum size limit for file allowed during field analysis</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>4.1 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3266 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum file for PGP-encrypted schema file analysis</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>25 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3266 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum object size for fields</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>25 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3266 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum total size allowed for manual extract</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>4.5 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3266 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3257 ">Maximum total number of files allowed for manual extract </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3260 ">
              <ul>
                <li>1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3263 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3266 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data Model Object Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3499">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3502">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e3505">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3508">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3499 ">Fields per data model object</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3502 ">
              <ul>
                <li>800 per field type</li>

                <li>1,050 total fields</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3505 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3508 ">Both custom and system fields are counted toward this limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3499 ">Maximum number of data model objects</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3502 ">
              <ul>
                <li>7,500</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3505 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3508 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3499 ">Maximum number of custom relationships per data model object</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3502 ">
              <ul>
                <li>25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3505 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3508 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data Shares Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3623">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3626">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e3629">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3632">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3623 ">Total number of data shares per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3626 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3629 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3632 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3623 ">Total number of data share targets per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3626 ">
              <ul>
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3629 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3632 ">This limit isn’t applicable for Salesforce <span>Data 360</span> data
              share targets.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3623 ">Maximum number of objects included per data share</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3626 ">
              <ul>
                <li>250</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3629 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3632 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data Transforms Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3747">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3750">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e3753">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3756">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3747 ">Total number of streaming data transforms per org </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3750 ">
              <ul>
                <li>25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3753 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3756 ">Contact your Account Executive to adjust this limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3747 ">Maximum number of characters in a streaming data transform SQL statement </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3750 ">
              <ul>
                <li>20,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3753 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3756 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3747 ">Maximum number of batch transforms that can be created in an org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3750 ">
              <ul>
                <li>1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3753 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3756 ">Contact your Account Executive to adjust this limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3747 ">Maximum runtime (duration) of a batch transform job before it’s canceled by the
              system</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3750 ">
              <ul>
                <li>24 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3753 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3756 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3747 ">Maximum concurrent batch transforms that can be run at a time</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3750 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3753 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3756 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Document AI Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.894736842105264%">
          <col style="width:21.052631578947366%">
          <col style="width:21.052631578947366%">
          <col style="width:28.000000000000004%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3921">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3924">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e3927">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e3930">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum size of unstructured data files for Document AI processing</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <p>DOCX</p>
              <ul>
                <li>Real-time: 10 MB and up to 25 pages</li>

                <li>Batch processing: 25 MB</li>

              </ul>
              <p>JPEG, JPG, PNG</p>
              <ul>
                <li>Real-time: 10 MB</li>

                <li>Batch processing: 25 MB</li>

              </ul>
              <p>MD</p>
              <ul>
                <li>1 MB</li>

              </ul>
              <p>PDF</p>
              <ul>
                <li>Real-time: 10 MB and up to 25 pages</li>

                <li>Batch processing: 25 MB and up to 100 pages</li>

              </ul>
              <p>PPTX</p>
              <ul>
                <li>Real-time: 10 MB and up to 25 slides</li>

                <li>Batch processing: 25 MB</li>

              </ul>
              <p>TXT</p>
              <ul>
                <li>1 MB</li>

              </ul>
              <p>XLSX</p>
              <ul>
                <li>Rows: 5000</li>

                <li>Columns: 200</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">LLM Token consumption varies based on the data density and complexity in input
              file and the generated output. These limits apply to the UI and API for extracting
              data and schemas. </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum number of source documents uploaded for a given DLO</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum number of requests per minute for all Document AI functions</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum number of fields in a schema tree when calling the data extraction API
              with an inline schema (no source DMO)</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum number of fields in the root object when creating a document schema
              config with a source DMO</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum number of columns in a table (nested DLO) when creating a document
              schema config</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>25</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum levels of nesting in a document schema config</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3921 ">Maximum number of tables (nested DLOs) in a document schema config</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3924 ">
              <ul>
                <li>5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e3927 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e3930 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Identity Resolution Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.145359019264447%">
          <col style="width:17.513134851138354%">
          <col style="width:17.513134851138354%">
          <col style="width:37.828371278458846%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4247">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4250">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e4253">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4256">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Total number of identity resolution rulesets</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>5 per primary data model object per data space</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">
              <p>This limit is enforced in the UI. </p>
              <p style="margin-bottom:0;">All profile records processed by all
                active rulesets are summed when calculating billable usage. To avoid excess credit
                consumption, we recommend deleting unneeded rulesets. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum scheduled job frequency per ruleset</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>Once per day</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">Because the time of day can vary, ruleset jobs can occasionally run more than
              once in a 24-hour period. Scheduled ruleset jobs are skipped if there are no changes
              to source data, object mappings, or ruleset configurations. This limit is enforced
              automatically and isn't configurable.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum number of ruleset jobs in any 24-hour period</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>4 per ruleset per data space</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">Ruleset jobs don’t run if there are no changes to source data, object mappings,
              or ruleset configurations, or if you’ve already run 4 ruleset jobs in the last 24
              hours.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum number of source profiles that can be unified into a single unified
              profile</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>50,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">Large profiles usually result from poor data quality or match rules that are
              too broad. To reduce the number of matching records, clean your data or refine your
              match rules.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum size of source records processed in a ruleset</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>15 KB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">Records that are larger than 15 KB are skipped when rulesets run.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum number of match rules per ruleset</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum number of match criteria per match rule</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum combined character count of values reviewed by a match rule</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>500 characters</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">If the sum of characters of values being matched by a single match rule is
              greater than 500, some values will be truncated during matching. This can result in
              incorrect matches.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Match methods used during real-time matching</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>Exact and Exact Normalized match only</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">All match rules are evaluated using the Exact or Exact Normalized match methods
              during real-time matching. The select match method is used during scheduled
              matching.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum number of individual profile identifiers included in a unified
              profile</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>75</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">
              <p>The source profile identifiers that can be included in a real-time data graph
                are further limited by data source.</p><a name="c360_a_limits_and_guidelines__ul_b4w_mzj_42c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_b4w_mzj_42c">
                <li>Include no more than 25 profile records that include source records ingested
                  by website and mobile connections.</li>

                <li>Include no more than 50 other source profiles.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4247 ">Maximum number of engagement events included in a unified profile</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4250 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4253 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4256 ">See also <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_type_compare.htm&amp;release=264.0.0&amp;type=5" title="Identity resolution can perform two types of ruleset runs: scheduled or real-time. They differ in how and when the two types of ruleset runs are performed, and how they interact with other features.">Scheduled and Real-Time Matching in Identity Resolution</a></td>

          </tr>
        </tbody>
      </table>

## Intelligent Context Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4601">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4604">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e4607">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4610">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4601 ">Maximum number of files that can be uploaded</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4604 ">
              <ul>
                <li>5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4607 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4610 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4601 ">Maximum size of files that can be uploaded</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4604 ">
              <ul>
                <li>10 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4607 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4610 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4601 ">Maximum number of DMO records that can be selected</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4604 ">
              <ul>
                <li>30</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4607 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4610 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Private Connect for Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4724">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4727">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e4730">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4733">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4724 ">Maximum number of private network routes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4727 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4730 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4733 ">Additional private network routes are available for purchase.</td>

          </tr>
        </tbody>
      </table>

## Real-Time Insights Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.188940092165897%">
          <col style="width:23.04147465437788%">
          <col style="width:23.04147465437788%">
          <col style="width:26.72811059907834%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4793">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4796">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e4799">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4802">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4793 ">Maximum number of real-time insights</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4796 ">
              <ul>
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4799 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4802 ">Real-time insights can only be built from real-time data graphs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4793 ">Maximum number of real-time insight fields (dimensions and measures)</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4796 ">
              <ul>
                <li>15</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4799 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4802 ">
              <ul>
                <li>This limit is for the total number of dimensions and measures in the real-time
                  insight. </li>

                <li>Real-time insights automatically include the primary key from the real-time
                  data graph they’re built on as a dimension. The primary key can’t be
                  removed.</li>

                <li>All dimensions and measures used in the real-time data graph must be added to
                  the real-time data graph first.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4793 ">Maximum number of related-DMOs</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4796 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4799 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4802 ">
              <ul>
                <li>Only DMOs that have a many-to-one relationship with an existing real-time Data
                  Graph Engagement DMO.</li>

                <li>The DMO must have a direct relationship to the real-time Data Graph Engagement
                  DMO.</li>

                <li>The maximum is for all active real-time insights across all data spaces.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Segmentation Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.645756457564573%">
          <col style="width:18.45018450184502%">
          <col style="width:18.45018450184502%">
          <col style="width:37.45387453874539%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4940">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4943">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e4946">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e4949">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of active segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>9,950</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">An active segment is a created segment with all functionality available. These
              limits are enforced by the UI. Learn more in
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&amp;type=5&amp;language=en_US" target="_blank">Create a Segment in <span>Data 360</span></a> and
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_segment_types_statuses.htm&amp;type=5&amp;language=en_US" target="_blank">Segment Types and Statuses</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of attributes with value suggestions</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>500</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">Value suggestions can be enabled for up to 500 attributes for your entire org.
              Learn more in
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_suggested_values_in_segments.htm&amp;type=5&amp;language=en_US" target="_blank">Use Value Suggestions in
                Segmentation</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of standard concurrent publishes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of filters</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">You can have up to 50 filters each in the Include and Exclude tabs. Learn more
              in
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&amp;type=5&amp;language=en_US" target="_blank">Segment Your Data in Attributes</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of months that events are queried for standard segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>24</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">The segmentation event limit is 24 months or less. This limit is enforced by
              the UI. For scheduled and manual publishes, segments error if a date range goes past
              the 24-month range. To run the segment again, adjust your event dates to fit that
              range.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of scheduled publishes per standard segment per day</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>2</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">This limit is enforced by the UI. Learn more in
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_publish_segment.htm&amp;type=5&amp;language=en_US" target="_blank">Publish a Segment in <span>Data 360</span></a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of rapid segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of rapid concurrent publishes</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of days that events are queried for rapid segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>7</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">The segmentation event limit is 7 days. This limit is enforced by the UI. For
              scheduled and manual publishes, segments error if a date range goes past the 7-day
              range. To run the segment again, adjust your event dates to fit that range.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of scheduled publishes per rapid segment per day </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>24</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of real-time segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>35</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of engagement data model objects included in a real-time
              segment</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of streaming events included in a real-time segment</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum levels of nested segments in a real-time segment</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Exclusion in a real-time segment</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>Not available</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Total number of processed records for rapid segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>600 million</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">This limit is for records processed for a rapid segment, which is the sum of
              records present in the data streams associated with the segment. This limit isn’t
              associated with the segment population.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of Einstein segments created per month</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 ">
              <ul>
                <li>160</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">The default limit is 20.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4940 ">Maximum number of waterfall segments</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4943 "><a name="c360_a_limits_and_guidelines__ul_gp4_bn2_f2c"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_gp4_bn2_f2c">
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e4946 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e4949 ">This limit is enforced by the UI. Learn more in <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_waterfall_segment.htm&amp;type=5&amp;language=en_US" target="_blank">Create a Waterfall Segment</a>.</td>

          </tr>
        </tbody>
      </table>

## Streaming Insights Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.293172690763047%">
          <col style="width:20.08032128514056%">
          <col style="width:20.08032128514056%">
          <col style="width:36.54618473895582%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e5441">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e5444">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e5447">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e5450">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Aggregation time window</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 ">
              <ul>
                <li>Minimum: 1 minute</li>

                <li>Maximum: 24 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">Learn more about the differences between <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_considerations_and_guidelines.htm&amp;type=5&amp;language=en_US" target="_blank">Streaming Insights and Calculated
                Insights</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Total number of dimensions</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 ">
              <ul>
                <li>10</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">For Streaming Insights, window start and window end are required dimensions and
              are included in the total dimension limit. </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Total number of measures</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 ">
              <ul>
                <li>5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">Measures can use Count and Sum functions only.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Total number of Streaming Insights</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 ">
              <ul>
                <li> 20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Unsupported features</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 ">
              <ul>
                <li>Streaming insights aren’t available in segmentation or activation</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Supported primary DMO objects</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 "><a name="c360_a_limits_and_guidelines__ul_srp_b41_zdc"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_srp_b41_zdc">
                <li>DMOs with specific streaming sources</li>

                <li>Streaming DMO must be Engagement type. A Streaming DMO of type Other or
                  Profile isn’t allowed.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">
              <p>Primary objects are filtered DMOs created from any of these streaming
                connectors:</p><a name="c360_a_limits_and_guidelines__ul_wnm_b5z_ydc"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_wnm_b5z_ydc">
                <li>Web SDK</li>

                <li>Mobile SDK</li>

                <li>Marketing Cloud Personalization</li>

                <li>Ingestion API (Streaming)</li>

                <li>Ingestion API (Batch)</li>

                <li>Amazon Kinesis</li>

                <li>Apache Kafka</li>

                <li>CRM Streaming</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5441 ">Allowed joins</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5444 "><a name="c360_a_limits_and_guidelines__ul_afw_c41_zdc"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_afw_c41_zdc">
                <li>DMO must be an inner join of Engagement type. A DMO of type Other or Profile
                  isn’t allowed.</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5447 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5450 ">
              <p>During the identity resolution process, unified objects from the Individual DMO
                include these objects:</p><a name="c360_a_limits_and_guidelines__ul_g5x_p5z_ydc"><!-- --></a>
              <ul id="c360_a_limits_and_guidelines__ul_g5x_p5z_ydc">
                <li>Unified Individual</li>

                <li>Individual Link</li>

                <li>Contact Point</li>

              </ul>
              <p style="margin-bottom:0;">Joins on objects unrelated to Individual or objects related to Account
                aren't allowed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Unstructured Data and Search Index Guidelines and Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.879271070615037%">
          <col style="width:22.779043280182236%">
          <col style="width:22.779043280182236%">
          <col style="width:27.5626423690205%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e5707">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e5710">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e5713">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e5716">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum size of unstructured data files - TXT or HTML formats</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>4 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">Files larger than 4 MB are added to unstructured data lake objects and
              unstructured data model objects, but they aren’t chunked or vectorized.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum size of unstructured data files - PDF, Excel, PowerPoint, Word, RTF,
              CSV, XML, Email, and Message formats </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>100 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">Files larger than 100 MB are added to unstructured data lake objects and
              unstructured data model objects, but they aren’t chunked or vectorized.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum size of unstructured data files - audio and video</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>File length: 1 hour</li>

                <li>File size: 1 GB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum size of unstructured data files - image formats</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>20 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum number of search indexes per <span>Data 360</span>
              instance</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>100</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum number of fields that can be selected for pre-filtering</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>10 per data type</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">Limit is applied for each data type. For example, a single search index can
              have up to 10 pre-filtering fields of the <strong class="uicontrol">Text</strong> data type and
              up to 10 pre-filtering fields of the <strong class="uicontrol">Date</strong> data type.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum query filter length in a hybrid search query</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>128,000 characters</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum query filter clauses in a hybrid search query</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>3,072</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum number of terms in the IN clause in a hybrid search query</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>4,096</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum number of results for a hybrid search query</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>2048</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum number of results for a vector search query</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>16,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Maximum amount of unstructured data that can be added to an enriched
              index</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>3 GB per day</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5707 ">Search Index processing time when enriched indexing is enabled</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5710 ">
              <ul>
                <li>Within 24 hours</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e5713 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e5716 ">Processing time varies based on LLM processing. Datasets smaller than 200 MB
              are processed within 2 hours.</td>

          </tr>
        </tbody>
      </table>

## API Guidelines and Limits

The concurrent request and query limits of Data 360 APIs are independent from the concurrency limits governing the Salesforce platform APIs.

**API Queries**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.75229357798165%">
          <col style="width:22.935779816513765%">
          <col style="width:22.935779816513765%">
          <col style="width:26.37614678899083%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6103">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6106">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6109">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6112">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6103 ">Total number of rows queried at a time in Query Editor</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6106 ">
              <ul>
                <li>1,000</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6109 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6112 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6103 ">Maximum timeout</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6106 ">
              <ul>
                <li>5 minutes</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6109 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6112 ">The HTTP 408 status code indicates a timeout.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6103 ">Total number of queries per day for Query API and Insights API</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6106 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;release=264.0.0&amp;type=5" title="Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.">Data Services Billable Usage Types for Data 360</a></td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6109 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6112 ">Applies to Query API v1 and v2.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6103 ">Total number of queries per day for Profile API</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6106 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;release=264.0.0&amp;type=5" title="Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.">Data Services Billable Usage Types for Data 360</a></td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6109 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6112 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6103 ">Total number of queries per month for Profile API</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6106 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;release=264.0.0&amp;type=5" title="Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.">Data Services Billable Usage Types for Data 360</a></td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6109 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6112 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

**Ingest Bulk API Limits**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.665207877461707%">
          <col style="width:21.88183807439825%">
          <col style="width:21.88183807439825%">
          <col style="width:27.571115973741794%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6266">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6269">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6272">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6275">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">API usage limits</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>Varies</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">After each request, your app must check the response code. The HTTP 429 Too
              Many Requests status code indicates that the app must reduce its request
              frequency.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">Bulk job retention time</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>7 days</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">Open bulk jobs with the status of Open or Upload Complete that are older than 7
              days are deleted from the ingestion queue.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">Maximum number of files per job</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>100 files</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">Maximum payload size</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>150 MB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">Referring to the CSV files uploaded via Bulk API.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">Number of requests or jobs allowed per hour</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>20</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">Number of concurrent jobs per connection per object</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>1</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">A job must be associated with a specific connection, and every connection is
              associated with a specific schema that defines object(s). A connector can support
              multiple connections. </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6266 ">Maximum number of concurrent jobs per org</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6269 ">
              <ul>
                <li>5</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6272 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6275 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

**Ingest Streaming API Limits**

These limits and guidelines are for streaming ingestion across Mobile and Web SDK and Ingestion API.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.87931034482759%">
          <col style="width:21.551724137931036%">
          <col style="width:21.551724137931036%">
          <col style="width:28.01724137931035%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6470">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6473">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6476">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6479">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6470 ">API usage limits</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6473 ">
              <ul>
                <li>Varies</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6476 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6479 ">After each request, your app must check the response code. The HTTP 429 Too
              Many Requests status code indicates that the app must reduce its request
              frequency.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6470 ">Expected latency for Ingestion API</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6473 ">
              <ul>
                <li>Non-real time: 2-3 minutes</li>

                <li>Real-time: 300 milliseconds</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6476 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6479 ">
              <p>Data is processed asynchronously approximately every 3 minutes.</p>
              <p style="margin-bottom:0;">The latency
                means that received records are processed every two minutes, but depending on the
                data volume and how busy the scheduler is, it can take additional time until the
                data is committed to storage and available for consumption.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6470 ">Expected latency for Mobile and Web SDK applications </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6473 ">
              <ul>
                <li>Profile data: 2-3 minutes</li>

                <li>Engagement data: 2-3 minutes</li>

                <li>Real-time for Profile and Engagement data: 300 milliseconds</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6476 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6479 ">To reduce processing power and bandwidth requirements, mobile events are queued
              on the device.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6470 ">Maximum number of records that can be deleted via Streaming API deletion </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6473 ">
              <ul>
                <li>200 records</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6476 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6479 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6470 ">Maximum payload size per request</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6473 ">
              <ul>
                <li>200 KB</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6476 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6479 ">JSON data uploaded via Streaming API have a maximum body size of 200-KB per
              request. The HTTP 403 Forbidden status code indicates that the API request exceeded
              the 200-KB limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6470 ">Total number of requests per second across all Ingestion API object
              endpoints</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6473 ">
              <ul>
                <li>250 requests</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6476 ">&nbsp;</td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6479 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

**Profile API Limits**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.059829059829056%">
          <col style="width:21.367521367521363%">
          <col style="width:21.367521367521363%">
          <col style="width:28.205128205128204%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6677">Feature or Function</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6680">Guidelines and Limits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221509e6683">Hard Limit?</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d221509e6686">Additional Information and Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6677 ">Maximum number of records returned per call </td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6680 ">
              <ul>
                <li>49,999</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6683 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6686 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature or Function" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6677 ">Total number of fields per record</td>

            <td data-label="Guidelines and Limits" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6680 ">
              <ul>
                <li>50</li>

              </ul>
            </td>

            <td data-label="Hard Limit?" class="slds-cell-wrap" style="vertical-align:top;" headers="d221509e6683 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:30px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/check_60.png" alt="Yes"></span>
            </td>

            <td data-label="Additional Information and Resources" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d221509e6686 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Unified Profile objects that are filtered on the index column have accelerated response rates. Other Profile category objects can’t guarantee a faster response.

- **[Developer Edition Limits and Guidelines for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_dev_ed.htm&release=264.0.0&type=5)**  
    Developer Edition orgs with Agentforce and Data 360 have certain limits and guidelines for Data 360 usage.

#### See Also

- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.")