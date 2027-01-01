---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fae4de6ef420d570aa28e2e1c8167bb11341dc7cdfeacc6f7e14b9f3a97c449
title: Picklist Values Customization for Affiliations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_customize_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0111e94f7d04c25214f1feb86fba661b93c8a6d3038168c16f83eeac9d25a40
description: To make it easier for your sales rep to select the appropriate options, customize the picklist values for fields in the Provider Affiliation object.
products:
  - Life Sciences
release: "264"
---
# Picklist Values Customization for Affiliations

To make it easier for your sales rep to select the appropriate options, customize the picklist values for fields in the Provider Affiliation object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here are some recommended values, but you can configure any values to fit your business needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175830e69">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175830e72">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175830e75">Recommended Picklist Values</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d175830e69 ">Provider Affiliation</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d175830e72 ">Affiliation Title</td>

          <td data-label="Recommended Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d175830e75 "><a name="lsc_affiliations_customize_picklist_values__ul_ofq_2fv_lgc"><!-- --></a>
            <ul id="lsc_affiliations_customize_picklist_values__ul_ofq_2fv_lgc">
              <li dir="ltr">
                <p dir="ltr">Board Member</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Chairman</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Specialist</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Surgery Specialist</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Vice Chairman</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d175830e72 ">Role</td>

          <td data-label="Recommended Picklist Values" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d175830e75 "><a name="lsc_affiliations_customize_picklist_values__ul_n5n_gfv_lgc"><!-- --></a>
            <ul id="lsc_affiliations_customize_picklist_values__ul_n5n_gfv_lgc">
              <li dir="ltr">
                <p dir="ltr">Attending</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Admitting</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Co-Business</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Consulting</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Staff</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d175830e69 ">Territory Provider Affiliation Assignment Rule</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d175830e72 ">Affiliation Role</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note We recommend that you define default values for the Role field on the Provider Affiliation object. This default value is used in the HealthcareProviderAffiliationHandler trigger handler.

#### See Also

- [_Salesforce Help:_ Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)
- [_Salesforce Help:_ Define Default Field Values](https://help.salesforce.com/s/articleView?id=platform.fields_defining_default_values.htm&language=en_US)