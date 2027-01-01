---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f838fd10a59b67b96d0fa0fa913e4d46dfb8dc46f63abd716c829c9c195f5060
title: Use Lightning Experience and the API to Verify That Geocodes Were Added
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_verify_that_geocode_information_was_added_to_records_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_verify_that_geocode_information_was_added_to_records_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2370e5f4431f6458ad03a551e1d17cb345cda8e16657c175a7dc8f1ac487ac36
description: After you activate a geocode rule, use Lightning Experience and the API to verify that geocodes were added to records.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Use Lightning Experience and the API to Verify That Geocodes Were Added

After you activate a geocode rule, use Lightning Experience and the API to verify that geocodes were added to records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3950e53">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3950e53 ">To use the Salesforce API:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3950e53 ">API Enabled</td>
          </tr>
        </tbody>
      </table>

In Setup, activate one of the geocode rules.

1. Review the geocode rule update status for a record.
    1. Open an account or lead record, depending on the geocode rule you activated.
    2. In the quick action menu, select **Check for New Data**.
        
        ![The Check for New Data quick action on an account record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_integration_status_quick_action.png)
        
        ![Data Status dialog showing several rules, including two geocode rules: (1) with status In Sync and (2) with status Not Compared](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_status_dialog_geocode_rules.png)
        
        If the rule’s status is In Sync, the record has up-to-date geocodes from the data service (1). If you see another status (2), add geocodes to the record by clicking **Update**.
2. Using the Salesforce API, make sure that the geocode fields have values.
    1. Get the value of the Id field for a record.
    2. Using the ID, query the address fields and geocode fields. Or query all records or the first X number of records for an object.
        
        Example: SOQL Query for Contacts
        
        ```
        SELECT Name, Email, MailingAddress, MailingCity, MailingState, MailingCountry, MailingLatitude, MailingLongitude, MailingGeocodeAccuracy
                        FROM Contact 
                        WHERE Id IN (’003D000000QRoqW’, ‘003R0000001ySoG’, ‘003D000000QRoqU’);
        ```
    3. Verify that the geocode fields have values.

#### See Also

- [Add Geocode Information to Record Page Layouts](https://help.salesforce.com/articleView?id=Add-Geocodes-to-Record-Page-Layouts&language=en_US&type=1)