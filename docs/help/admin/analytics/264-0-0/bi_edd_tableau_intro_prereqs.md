---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5cc772267189c111973a01aa921f13d509b2de8b1d174cee0765ad030c76e4
title: Prerequisites for Einstein Discovery in Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_tableau_intro_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_tableau_intro_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 543f68cbc421ebcb14f20b77dde7cec94b42fc591ff4f21d69ec0fc948292aec
description: Einstein Discovery in Tableau is supported in Tableau version 21.1 or later. Integration requires the appropriate license and user account setup.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Prerequisites for Einstein Discovery in Tableau

Einstein Discovery in Tableau is supported in Tableau version 21.1 or later. Integration requires the appropriate license and user account setup.

## License Requirements and Scope

To access Einstein Discovery functionality in Tableau, one of the following licenses must be provisioned in your Salesforce org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44746e33">License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44746e35">Enables You To</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d44746e33 ">Einstein Discovery in Tableau license</td>
            <td data-label="Enables You To" class="slds-cell-wrap" style="vertical-align:top;" headers="d44746e35 ">get predictions</td>
          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d44746e33 ">
              <ul>
                <li>CRM Analytics Plus license</li>
                <li>Einstein Predictions license</li>
              </ul>
            </td>
            <td data-label="Enables You To" class="slds-cell-wrap" style="vertical-align:top;" headers="d44746e35 ">
              <ul>
                <li>get predictions</li>
                <li>build, deploy, and manage models</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

These licenses are available for an extra cost. To learn more, see [License and Permissions Requirements for Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_about_license.htm&release=264.0.0&type=5 "To use Einstein Discovery, your org must be provisioned with an applicable license, and user accounts must be assigned the appropriate permissions.").

## Salesforce User Accounts

You need a Salesforce account that is configured to access Einstein Discovery.

Einstein Discovery in Tableau License

If you use the Einstein Discovery in Tableau license, then your user account must have the **View Einstein Discovery Recommendations Via Connect API** system permission assigned to it.

CRM Analytics Plus license or Einstein Predictions License

If you use either the CRM Analytics Plus license or Einstein Predictions license:

- To get predictions using already deployed Einstein Discovery predictions, the account must have the **View Einstein Discovery Recommendations** system permission assigned to it.
- To build, deploy, and manage predictions in Einstein Discovery, the account must have one of the following permissions assigned to it: **Manage Einstein Discovery**, **Create and Update Einstein Discovery Models**, or **Can Deploy and Manage Einstein Discovery Predictions**.

For Salesforce user account configuration instructions, see [Set Up Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_help_setup.htm&release=264.0.0&type=5 "Set up permissions in enable users in your org to use Einstein Discovery. Monitor usage statistics.").

## Tableau User Accounts

For setup instructions, see your Tableau documentation.