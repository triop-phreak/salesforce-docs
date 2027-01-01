---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d3ac9416ebdb79f80574e65e798233ba48a2691526209512cf10985c354b3d8
title: Confirm Permissions and User Access for Data Consumption Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16a95968a40b2afc235e0b9b719dbffe7fe0cda58c1d0aa68d09b907e85e9618
description: Confirm that the Data Consumption Framework permission is turned on and provide access to your users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Confirm Permissions and User Access for Data Consumption Framework

Confirm that the Data Consumption Framework permission is turned on and provide access to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d705e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d705e38 ">To use the Data Consumption Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d705e38 ">IndustriesServiceExcellenceAddOn</td>

          </tr>
        </tbody>
      </table>

1. Confirm with your Salesforce Account Manager that IndustriesServiceExcellenceAddOn is turned on in Salesforce.
2. For the Service type integration, set user access on Integration Provider Definitions to Read.
3. For the Process type integration, set user access like this:
    1. Asynchronous Request Response Events: View All Records
    2. Integration Provider Definitions: Read
    3. Service Catalog Request object: Create, Read, Update, and Delete