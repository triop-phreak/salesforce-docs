---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c13e1ef804a94483c4e000bcb1355b12281ecb832ea9a66247690fc668b0604
title: Understanding How Prior Year Values are Determined
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_determination_of_prior_year_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determination_of_prior_year_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd37e2bb03658982a2a5e894e8fd39a3b5cac7523916256ea058f3dd1c41b2fa
description: Determine prior year values with Read KPI.
products:
  - Consumer Goods
release: "264"
---
# Understanding How Prior Year Values are Determined

Determine prior year values with Read KPI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Certain Read KPIs, such as sales volume, planned volume, and previous year volume, are time-bound. For each Read KPI, the get measures functionality fetches the data and assigns them to the result weeks. Typically, KAM requires the prior year values of time-bound KPIs to facilitate comparisons. To fetch data, create a Read KPI and configure the week or year offset, and based on the offset configuration, the values for the desired weeks are fetched and shown. The system determines prior year values for both standard and custom calendars.

- **[Determination of Prior Year Values for Standard Calendars](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_prior_year_values_for_standard_calendars.htm&release=264.0.0&type=5)**  
    Determine prior year values for standard calendars.
- **[Determination of Previous-Year Values for Custom Calendars](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_prior_year_values_for_custom_calendars.htm&release=264.0.0&type=5)**  
    Understand how the system determines previous-year values based on the year offset when reading data for custom calendars.