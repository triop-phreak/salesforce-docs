---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b78658c0008446008673b9e7e1d9a497cc42860a34365b88516564fe2c0454c3
title: Create an Interaction Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_create_interaction_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_create_interaction_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22eb23201ae2488dea89178c2fd1c8d382abc8e5c91320ca4e9f29b323ebd5d6
description: Capture the details of an interaction in an interaction summary. When creating an interaction summary, you can take detailed meeting notes, specify the confidentiality level of the notes, and add action items or next steps. You can also add a related record such as an opportunity or a financial deal associated with the interaction.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Interaction Summary

Capture the details of an interaction in an interaction summary. When creating an interaction summary, you can take detailed meeting notes, specify the confidentiality level of the notes, and add action items or next steps. You can also add a related record such as an opportunity or a financial deal associated with the interaction.

### Required Editions

Ensure that the Interaction Summaries Lightning component is added to the account record page or the home page of your app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1304e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1304e67 ">To create an interaction summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1304e67 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On an account record page, on the Interaction Summaries component, click **New**.
2. Enter a title for the interaction summary and select the interaction that you’re creating the summary for.
3. Specify the other details, such as interaction purpose, confidentiality, status, meeting notes, and next steps.
4. Select the related opportunity, partner account, and offering, if any.
5. Save your changes.

#### See Also

- [Enable and Configure Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&release=264.0.0&type=5 "To enable the Interaction Summaries feature in your Salesforce org, enable the Interaction Summary setting. Add the Interaction Summaries Lightning component to the home or account page. On the account page, the Interaction Summaries component shows all interaction summaries for that account. On the Home page, it shows interaction summaries for all accounts that the user has access to. Next, add the Interaction Attendees Lightning component to the interaction summary or interaction page.")