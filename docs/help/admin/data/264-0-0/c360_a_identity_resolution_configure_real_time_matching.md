---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daf4c0b30fd02048e4b677228befa1d0f4d54dd4e278ca89b8283d458106c61e
title: Configure Real-Time Matching in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_configure_real_time_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_configure_real_time_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbddc3b8df1e09acaac8801600572ee14a12727c8a17a1d8497221f0a1238d7d
description: You can configure any ruleset for real-time matching after its first ruleset run is completed by creating a real-time data graph based on the ruleset’s output unified profile data model object.
products:
  - Data 360
release: "264"
---
# Configure Real-Time Matching in Data 360

You can configure any ruleset for real-time matching after its first ruleset run is completed by creating a real-time data graph based on the ruleset’s output unified profile data model object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d179698e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179698e63 ">To create or edit identity resolution rulesets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179698e63 ">
              <p>Permission set:</p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Set up required mappings.
2. Create an identity resolution ruleset.
3. Run identity resolution.
4. After the run is complete, set up a real-time data graph based on the unified profile created by the ruleset.
5. The real-time data graph is refreshed from the unified individual DMO every 24 hours during the pilot period.
6. During real-time matching, identity resolution matches a specific customer profile to a unified profile in the data graph to return real-time profile data.