---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51d5a0895e38c6b148a6ffaf437078557890b79149aaa4345ee906d02a9ff3f7
title: Customize the Billing and Usage Tab Components in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customization_of_components_used_by_billing_and_usage_tab_in_communications_service_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customization_of_components_used_by_billing_and_usage_tab_in_communications_service_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad367b33f899afcdcea9276fae92af6953303d072463b48b3d8d5a54241e0ce
description: Customize the FlexCards in the Billing and Usage tab to meet your business requirements.
products:
  - Communications
release: "264"
---
# Customize the Billing and Usage Tab Components in Communications Service Console

Customize the FlexCards in the Billing and Usage tab to meet your business requirements.

The Billing and Usage tab is built using FlexCards that use various Integration Procedures (IPs) to fetch and save the required data.

Here's information about the FlexCards used in each section or subtab of the tab. You can customize the tab by adding or removing FlexCards or by modifying the IPs that are used as the data source by various FlexCards.

Use this information to plan your tab customizations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40245e58">Flexcard</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40245e61">Data Source</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40245e64">Required Input</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40245e67">Sample Input</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40245e70">Used In</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryOverview</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetOverviewData </td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Overview subtab </td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryOverviewBalance</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetOverviewData </td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Billing Account Details section on the Overview subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryUsageDetailsContainer</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetUsageConsumptionData</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Current Service Usage Details section on the Overview subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryUsageDetailsProgressBar</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetUsageConsumptionData</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Current Service Usage Details section on the Overview subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryInvoiceoverview</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetOverviewData </td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Last Bill Details section on the Overview subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryPaymentOverview</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetOverviewData </td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Last Payment Details section on the Overview subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryUsageRecordsContainer</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetUsageRecordsData</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">
                <p style="margin-bottom:0;">Pagination attributes including offset and pageSize.</p>
              </td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"offset":"0","usageStartDate":"03-26-2024","usageEndDate":"03-28-2024","usageMinimumCharge":"3","usageMaximumCharge":"10","usageType":"voice","usageStatus":"guided;rated","pagesize":"10"}</code></pre>
              </td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Service Usage subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryUsageRecordsDataTable</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetUsageRecordsData</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">Pagination attributes including offset and pageSize, and totalRows.</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"offset":"0","usageStartDate":"03-26-2024","usageEndDate":"03-28-2024","usageMinimumCharge":"3","usageMaximumCharge":"10","usageType":"voice","usageStatus":"guided;rated","pagesize":"10"}</code></pre>
              </td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Service Usage subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryInvoices</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetInvoices</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Bills subtab</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e58 ">SFIBillingInquiryPaymentsSummary</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e61 ">sfi_GetPayments</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e64 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e67 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d40245e70 ">Payments subtab</td>

            </tr>
          </tbody>
        </table>

## Customize the Current Service Usage Details Section on the Overview Subtab on the Billing and Usage Tab

To customize the information in the Current Service Usage Details section, configure the sfi\_GetUsageConsumptionData Integration Procedure.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To configure Omnistudio components: | Omnistudio Admin |

This Integration Procedure uses the TM Forum 677 API to retrieve information about a billing account's service usage.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note When you configure the Integration Procedure, ensure that you adhere to the API specifications.

1. Configure the request path that retrieves the real consumption data.
    1. In the sfi\_GetUsageConsumptionData Integration Procedure, go to the TransformUsageConsumptionData section.
    2. Expand the SEND/RESPONSE TRANSFORMATIONS section.
    3. In Send JSON Path, replace the default value with your customized remote action.
    4. Save your changes.
2. Configure the counter types associated with your usage plans.
    1. In the sfi\_GetUsageConsumptionData Integration Procedure, go to the UsageConsumptionConfig section.
    2. In the Element Value Map section, add counter types as comma separated values.
        
        The default counter type is `used`.
        
        For example, you can set the counter types as sms and voice: `"counterType": "sms,voice"`.
    3. Save your changes.
3. Configure thresholds for your counter types.
    1. In the sfi\_GetUsageConsumptionData Integration Procedure, go to the UsageConsumptionConfig section.
    2. Click **Edit as JSON**.
    3. Add your required objects, each with a threshold and a color node.
        
        With thresholds, you can provide your service agents with a visual representation of data.
        
        For example, green can suggest that the customer used less than 50% of the minutes allocated to them in their plan, and red can indicate that the customer exceeded their data plan limit.
        
        Here's the default configuration:
        
        ```
        "thresholds": [
            {
                "threshold": 74,
                "color": "#2E844A"
            },
            {
                "threshold": 99,
                "color": "#FCC003"
            },
            {
                "threshold": 100,
                "color": "#BA0517"
            }
        ]
        ```
    4. Save your changes.

#### See Also

- [Omnistudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US)
- [TMF677 Usage Consumption Management API](https://www.tmforum.org/resources/standard/tmf677-usage-consumption-management-api-user-guide-v4-0-0/)

## Customize the Service Usage Subtab on the Billing and Usage Tab in Communications Service Console

To customize the Service Usage subtab, configure the sfi\_GetUsageRecordsData Integration Procedure.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To configure Omnistudio components: | Omnistudio Admin |

This Integration Procedure uses the TM Forum 635 API to retrieve service usage records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note When you configure the Integration Procedure, ensure that you adhere to the API specifications.

1. Configure the request path that retrieves the service usage records.
    1. In the sfi\_GetUsageRecordsData Integration Procedure, go to the TransformUsageRecordsData section.
    2. Expand the SEND/RESPONSE TRANSFORMATIONS section.
    3. In Send JSON Path, replace the default value with your customized remote action.
2. Modify the mock TM Forum 635 API data.
    1. In the sfi\_GetUsageRecordsData Integration Procedure, go to the UsageRecordsStub section.
    2. Expand the RESPONSE TRANSFORMATIONS section.
    3. In Response JSON Path, replace the default value with your customized remote action.
3. Customize the maximum number of service usage records retrieved at a time.
    
    By default, 20 records are retrieved.
    
    1. In the sfi\_GetUsageRecordsData Integration Procedure, go to the UsageRecordsResponse section.
    2. Expand the ADDITIONAL OUTPUT RESPONSE section.
    3. Update UsageRecordsCount with your custom API response count.

#### See Also

- [Omnistudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US)
- [TMF677 Usage Consumption Management API](https://www.tmforum.org/resources/standard/tmf677-usage-consumption-management-api-user-guide-v4-0-0/)

## Customize Options for Your Service Agents to View and Download Bills

Configure the `SFIBillingInquiryInvoices` Flexcard to customize file types for bills.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To configure Omnistudio components: | Omnistudio Admin |

1. Update the `commsBillingInquiryActionMenuItems` Lightning Web Component (LWC) in the **SFIBillingInquiryInvoices** Flexcard:
    
    For information on how to edit Flexcards, see [FlexCards Versioning and Cloning](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_versioning_and_cloning.htm&language=en_US).
    
    1. Click the `commsBillingInquiryActionMenuItems` LWC.
    2. Click the **Properties** tab.
    3. In the Attributes section, update the value of the documentTypeMapping attribute.
        
        With the default configuration, your service agents can view and download bills in the PDF, CSV, HTML, and Text formats.
        
        ```
        {
          "PDF": "application/pdf",
          "CSV": "text/csv",
          "HTML": "text/html",
          "Text": "text/plain"
        }
        ```
2. Save your changes.

Your service agents can view and download bills in your customized formats.