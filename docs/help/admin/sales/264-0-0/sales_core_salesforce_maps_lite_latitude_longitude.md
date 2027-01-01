---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dfdeacf1ef601d9a91fce9a406254335eca9b9f2a7be97ea82684b71e03a1eb
title: Resolve Latitude and Longitude Discrepancies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_core_salesforce_maps_lite_latitude_longitude.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_core_salesforce_maps_lite_latitude_longitude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2fc7f20b497ffe23e282d625a471a2a04f4c99404f2f2e2134d83becd1d32fe
description: Unblock your reps so that they can plan for in-person and virtual visits when they identify accounts, contacts, and leads on a map using Salesforce Maps Lite. If your reps can’t plot records, or the records appear in the wrong locations, you can help resolve any geographical location issues.
products:
  - Sales Cloud
release: "264"
---
# Resolve Latitude and Longitude Discrepancies

Unblock your reps so that they can plan for in-person and virtual visits when they identify accounts, contacts, and leads on a map using Salesforce Maps Lite. If your reps can’t plot records, or the records appear in the wrong locations, you can help resolve any geographical location issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Eligible <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Sales, Service, Industry Clouds, and Government Cloud Plus. Not available for customers complying with Hyperforce European Union Operating Zone data residency requirements. For eligibility requirements, contact your account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54013e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54013e66 ">To turn on Salesforce Maps Lite:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54013e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Confirm whether you have these data integration rules activated: Geocodes for Account Billing Address, Geocodes for Contact Mailing Address, and Geocodes for Lead Address.
    
    See [Activate the Data Integration Rule for a Data Service](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&type=5&language=en_US).
    
    If you don’t have data integration rules activated, skip to Step 4.
2. Verify the addition of latitude and longitude coordinates in Salesforce records.
    
    See [Use Lightning Experience and the API to Verify That Geocodes Were Added](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_verify_that_geocode_information_was_added_to_records_lex.htm&type=5&language=en_US).
3. If you verified the addition of latitude and longitude coordinates in those records, identify and resolve any discrepancies.
    
    See [Check the Match Rates for a Data Service](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_admin_clean_vitals.htm&language=en_US).
4. If you don’t have data integration rules activated, but you have latitude and longitude coordinates in Salesforce records, update the coordinates manually in those records. Or remove the coordinates altogether so that Salesforce Maps Lite generates them.
    
    Generated coordinates last for just the session in Salesforce Maps Lite and don’t populate location fields in Salesforce records.

If you don’t have data integration rules activated, and you don’t have latitude and longitude coordinates in Salesforce records, Salesforce Maps Lite generates them. Generated coordinates last for just the session in Salesforce Maps Lite and don’t populate location fields in Salesforce records. You can investigate any location issues related to generated coordinates using these resources.

See [Troubleshooting Expectations when Using Salesforce Maps for Address Geocoding](https://help.salesforce.com/s/articleView?id=000394042&type=1&language=en_US) and [Salesforce Maps Geocoding FAQ](https://help.salesforce.com/s/articleView?id=000380853&type=1&language=en_US).

#### See Also

- [Showing Customers and Prospects on a Map](https://help.salesforce.com/s/articleView?id=sales.sales_core_salesforce_maps_lite.htm&release=264.0.0&type=5 "Let your reps identify customers and prospects on a map. That way, your reps can better plan their routes with fewer miles and set up appointments with fewer gaps in their schedules using Salesforce Maps Lite.")