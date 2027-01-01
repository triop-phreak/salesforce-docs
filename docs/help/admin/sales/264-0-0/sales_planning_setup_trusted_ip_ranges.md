---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b114a7ebe369be2b474b186a6b0062d7c3531bc2021f52af12520e861c2f9a3
title: Add Trusted IP Ranges to the OAuth User’s Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_planning_setup_trusted_ip_ranges.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_trusted_ip_ranges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4debf81b5a2e7d23875e4f77fb2ab2a8e5ab6d93a5087f993392fd560327f128
description: If your org enforces IP restrictions, add the trusted IP ranges to the OAuth user’s profile so that your org can reach the backend services required by Sales Planning and Salesforce Maps products.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add Trusted IP Ranges to the OAuth User’s Profile

If your org enforces IP restrictions, add the trusted IP ranges to the OAuth user’s profile so that your org can reach the backend services required by Sales Planning and Salesforce Maps products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

Your org processes all communication with backend services through the OAuth user. If your org enforces IP restrictions, add the trusted IP ranges to that user’s profile so that your org can reach the backend services required by Sales Planning and Salesforce Maps products.

By default, the SPM Packages connected app is installed with the **IP Relaxation** setting set to **Enforce IP Restrictions**. When a profile has login IP ranges, your org allows access to backend services only for the trusted IP ranges in this topic. To manage connected apps, see [Manage a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_additional_settings.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note These IP ranges are dynamic and can change at any time.

1. Identify the OAuth user.
    
    - For the Salesforce Maps package, including Territory Planning, see [Designate an OAuth User for Data Processing and Optimizations](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_access.htm&type=5&language=en_US).
    - For the Sales Planning package, see [Designate an OAuth User](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_oauth_designation.htm&type=5&language=en_US).
2. On the OAuth user’s profile, update the login IP ranges to include the trusted IP ranges for your org’s region.
    
    For instructions, see [Restrict Login IP Ranges](https://help.salesforce.com/s/articleView?id=xcloud.login_ip_ranges.htm&type=5&language=en_US). To find where your org is located, see [Determine Where Your Salesforce Org Is Hosted](https://help.salesforce.com/s/articleView?id=000396845&type=1&language=en_US).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59798e139">Region</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59798e142">Trusted IP Ranges</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d59798e139 ">US</td>

                <td data-label="Trusted IP Ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d59798e142 ">
                  <ul>
                    <li>107.21.5.76/32</li>

                    <li>3.226.20.5/32</li>

                    <li>54.85.243.76/32</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d59798e139 ">EU</td>

                <td data-label="Trusted IP Ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d59798e142 ">
                  <ul>
                    <li>18.159.164.231/32</li>

                    <li>3.120.204.232/32</li>

                    <li>52.57.146.139/32</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)
    
    Note If the OAuth user’s profile doesn’t list any login IP ranges, skip this step.