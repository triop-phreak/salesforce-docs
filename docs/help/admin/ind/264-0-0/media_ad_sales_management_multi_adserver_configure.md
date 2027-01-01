---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 447afd0babefe5110e785f848ec398c8754d4015fbfe372fd9ce81d6343c1053
title: Configure Multi-Ad Server Support for Check Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_multi_adserver_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_multi_adserver_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0603c64cfc2963ec54873dbf55f4633dc15b4fc12c9ac6f9d046ce7cdd867655
description: Set up your Ad Server records to route check availability requests to different ad servers.
products:
  - Media
release: "264"
---
# Configure Multi-Ad Server Support for Check Availability

Set up your Ad Server records to route check availability requests to different ad servers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32402e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32402e60 ">To configure multi-ad server support for check availability:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32402e60 ">
              <p style="margin-bottom:0;">Media Cloud Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you create named credentials for each ad server's orchestration service base URL. Instead of a specific ad server, point the named credential to the base URL of the service that orchestrates callouts.

1. Go to the ad server record that you want to configure.
2. In the Named Credential Reference field, enter the named credential that points to the base URL of your orchestration service for this ad server.
3. In the Ad Server Properties field, enter a JSON string with these properties:`{ "CHECK_AVAILABILITY_API_PATH": "<your-api-path>", "API_TIMEOUT": 10000 }`
    
    Where API\_TIMEOUT is the timeout value in milliseconds for the API callout.
4. Save the Ad Server record.
5. Repeat steps 1–4 for each additional ad server.
6. (Optional) To support targeting across multiple ad servers, create records in AdTargetSegmentValue with unique name and ServerIdentifier values for each ad server. Include an ad server identifier in the Name field to help users distinguish values in the targeting window.
7. (Optional) For embedded targeting, configure ad server-specific targeting values in AdProductDefaultTargetValue for each ad server-specific product.

When users check availability for a line item, the system uses the callout details from the associated Ad Server record to route the request to the correct ad server.