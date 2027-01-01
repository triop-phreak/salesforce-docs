---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23627f4b34f4d1d173b572e0a77a6451e7f30a821f435644ce12a418c243b01
title: Create a Named Credential for Ad Audiences Activation Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_create_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_create_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1462d2b8f05267a470ccbe4eb1d592360f06abc8d5a37e0d059fd2d3c0dcd1f4
description: Create a named credential to authenticate to an Ad Audiences partner platform. Use the credential to create activation targets for the same destination with the same login credentials. You need separate named credentials for segment activation and CAPI activation targets.
products:
  - Data 360
release: "264"
---
# Create a Named Credential for Ad Audiences Activation Targets

Create a named credential to authenticate to an Ad Audiences partner platform. Use the credential to create activation targets for the same destination with the same login credentials. You need separate named credentials for segment activation and CAPI activation targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US&amp;type=5l" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Ad Audiences</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54040e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54040e69 ">To create an API activation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54040e69 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud Setup, go to Other Connectors.
2. Select **New**.
3. Select the Targets tab.
4. Select the activation target.
5. Enter a Connection Name. Data 360 automatically populates the Connection API Name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Use the Connection API Name when you create activation targets programmatically.
6. Select **Authenticate**. Data 360 redirects you to the partner login page.
7. Enter your login details and select **Confirm**.
8. Save your changes.

You can now use this named credential to create activation targets.