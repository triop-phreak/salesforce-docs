---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd0dfb5c5260e88acce3f4e9c5ff941afc2e730cc065ff75d7ec26c3cf475dd4
title: Use Salesforce Classic and the API to Verify That Geocodes Were Added
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_verify_that_geocode_information_was_added_to_records_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_verify_that_geocode_information_was_added_to_records_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8925afd87f53d036446af7ff193f8193304442e93a4f97ad750a5aaf1e498938
description: After you activate a geocode rule, use Salesforce Classic and the API to verify that geocodes were added to records.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Use Salesforce Classic and the API to Verify That Geocodes Were Added

After you activate a geocode rule, use Salesforce Classic and the API to verify that geocodes were added to records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4352e53">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4352e53 ">To use the Salesforce API:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4352e53 ">API Enabled</td>
          </tr>
        </tbody>
      </table>

In Setup, activate one of the geocode rules.

1. Review the geocode rule update status for a record.
    1. Open an account or lead record, depending on the geocode rule you activated.
    2. In the Data Integration Rules section, review the geocode rule update status.
        
        ![Record showing geocode rule update status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_dot_com_xclean_206_verify_geocodes_contacts_callouts.png)
        
        If the geocode rule’s update status is In Sync, the record has up-to-date information from the data service. If you see another status, you can manually update the record by clicking **Update**.
2. Using the Salesforce API, make sure that the geocode fields have values.
    1. Get the value of the Id field for a record.
    2. Using the ID, query the address fields and geocode fields. Alternatively, you can query all records or the first X number of records for an object.
        
        Example: SOQL Query for Contacts
        
        ```
        SELECT Name, Email, MailingAddress, MailingCity, MailingState, MailingCountry, MailingLatitude, MailingLongitude, MailingGeocodeAccuracy
                        FROM Contact 
                        WHERE Id IN (’003D000000QRoqW’, ‘003R0000001ySoG’, ‘003D000000QRoqU’);
        ```
    3. Verify that the geocode information fields have values.

#### See Also

- [Add Geocode Information to Record Page Layouts](https://help.salesforce.com/articleView?id=Add-Geocodes-to-Record-Page-Layouts&language=en_US&type=1)