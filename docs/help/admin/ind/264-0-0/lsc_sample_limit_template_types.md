---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c24083f8c4fcc54ce11b9811fc4a697dbffb06e173f9a44d196e0210ec36325d
title: Types of Sample Limit Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limit_template_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_template_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43e2c84efd8f475e768c81dbf15fa9ba8e3e922e7bc420dde62b347a3417ea88
description: Life Sciences Cloud for Customer Engagement includes a generic sample limit template and several country-specific templates by default. You can also create custom generic templates by cloning the default template. Or, you can create and configure advanced templates based on requirements for other countries.
products:
  - Life Sciences
release: "264"
---
# Types of Sample Limit Templates

Life Sciences Cloud for Customer Engagement includes a generic sample limit template and several country-specific templates by default. You can also create custom generic templates by cloning the default template. Or, you can create and configure advanced templates based on requirements for other countries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260929e68">Template Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260929e71">Features</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260929e74">Limitations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e68 ">Default Country-specific Templates</td>

            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e71 ">
              <ul>
                <li>Templates are predefined, and you can’t customize, edit, or delete them.</li>

                <li>Initialize sample limits automatically for new healthcare professional (HCP)
                  and healthcare organization (HCO) accounts.</li>

              </ul>
            </td>

            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e74 ">
              <ul>
                <li>After limits are created, you can’t change them.</li>

                <li>You can assign only one template to a product.</li>

                <li>You can’t use template priority to determine the limits to apply.</li>

                <li>The only rule enforcement type is Error, meaning that distributions are
                  blocked after limits are met.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e68 ">Default Generic Template</td>

            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e71 ">
              <ul>
                <li>Templates are predefined, and you can’t customize, edit, or delete them.</li>

                <li>Initialize sample limits automatically for HCP and HCO accounts.</li>

                <li>After the template is applied to a product, update the limits and period from
                  the Sample Limit Rules page.</li>

              </ul>
            </td>

            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e74 ">
              <ul>
                <li>You can’t assign a priority to the default generic template.</li>

                <li>You can’t assign multiple templates to one product.</li>

                <li>The only rule enforcement type is Error, meaning that distributions are
                  blocked after limits are met.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e68 ">Custom (Cloned) Generic Template</td>

            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e71 ">
              <ul>
                <li>Create a custom generic template by cloning the default generic template.</li>

                <li>Choose between Error and Warning enforcement types to define what happens when
                  sample limits are violated.</li>

                <li>Assign multiple templates to the same product. To determine which sample limit
                  rules take precedence when multiple templates apply, assign each template a
                  priority.</li>

                <li>Update limits for the sample product by creating another custom generic
                  template and assigning it a higher priority.</li>

                <li>When a new account is created and multiple cloned generic templates apply to
                  the product, sample limits are created based on the highest priority
                  template.</li>

                <li>New sample limits aren’t created when an account has existing sample limits
                  with a higher priority.</li>

                <li>You must create templates separately and assign them to accounts or account
                  segments.</li>

              </ul>
            </td>

            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e74 ">
              <ul>
                <li>If you assign a custom generic template to a product, you can’t assign a
                  country-specific template.</li>

                <li>You can’t use a custom generic template to initialize sample limits
                  automatically for new HCP and HCO accounts.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e68 ">Advanced Template defined as Required by Law</td>

            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e71 ">
              <ul>
                <li>The template acts as a country-specific template.</li>

                <li>Initialize sample limits automatically for HCP and HCO accounts.</li>

              </ul>
            </td>

            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e74 ">
              <ul>
                <li>You can't change limits after they're created.</li>

                <li>You can assign only one template to a product.</li>

                <li>You can’t use template priority to determine the limits to apply.</li>

                <li>The only rule enforcement type is Error, meaning that distributions are
                  blocked after limits are met.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e68 ">Advanced Template not defined as Required by Law</td>

            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e71 ">
              <ul>
                <li>Select the enforcement type to define what happens when distributions violate
                  sample limits.</li>

                <li>Initialize sample limits automatically for HCP and HCO accounts.</li>

              </ul>
            </td>

            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d260929e74 ">
              <ul>
                <li>You can't change limits after they're created.</li>

                <li>You can assign only one template to a product.</li>

                <li>You can’t use template priority to determine the limits to apply.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>