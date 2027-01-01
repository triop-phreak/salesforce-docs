---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8abaf68927a3035097fd71b430dc6dc5662695cd549a6ce73a014a6e9e283a3a
title: Group Benefits Usage Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_usage_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_usage_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5e67ae0a67a54f8827732050271dc295c82beea8046576366702aa25f2597a1
description: Use of Insurance Group Benefits impacts the consumption of credits used for billing in these usage types.
products:
  - Insurance
release: "264"
---
# Group Benefits Usage Considerations

Use of Insurance Group Benefits impacts the consumption of credits used for billing in these usage types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167108e70">Usage Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167108e73">description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167108e76">notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d167108e70 ">Group Quoting and Rating</td>

          <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167108e73 ">Tracks credits used for Group Quoting</td>

          <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d167108e76 ">
            <p>Credits are consumed when any of the following actions occur.</p>
            <ul>
              <li>Create a quote from UI or through API.</li>

              <li>For every configuration change in quote, such as update attributes, add or
                remove coverage from UI or through API.</li>

              <li>Click <strong class="uicontrol">Rate Quote</strong> or <strong class="uicontrol">Rate</strong> on the
                quote page.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d167108e70 ">Enrollment</td>

          <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167108e73 ">Tracks credits used for Enrollment and census management</td>

          <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d167108e76 ">
            <p>Credits are consumed when any of the following actions occur.</p>
            <ul>
              <li>Click <strong class="uicontrol">Upload Census</strong> in the group census page </li>

              <li>Click <strong class="uicontrol">Configure Plan</strong> in the group census page.</li>

              <li>Click <strong class="uicontrol">Enroll</strong> in the group census page.</li>

              <li>Invoke the Plan Eligibility API.</li>

              <li>Invoke the Individual Rating API.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The exact number of credits utilized are function of number of members and number of plans.

Group Benefits Credits usage isn’t reported in Digital Wallet. Your usage statement will be sent via email on a monthly basis. For details about how the Group Benefits Credits usage type is billed, see the Group Benefits Rate Card. For more information on how usage is billed, refer to your contract or contact your account executive.