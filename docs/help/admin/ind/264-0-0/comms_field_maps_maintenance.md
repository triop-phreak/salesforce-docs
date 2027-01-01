---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70958fd520cc07df4b2aeb9d04ac922a28790d8317c181811c8752800ad1a031
title: Field Maps Maintenance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_field_maps_maintenance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_field_maps_maintenance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c514ea92e95950db515046a51ef90a4ae3da5f80a912b7640725cf1cbe46a3c
description: This job creates or restores default Field Mapper settings that the CPQ flow uses to map fields between objects. This job is critical for obtaining the latest field mappings for new fields.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Field Maps Maintenance

This job creates or restores default Field Mapper settings that the CPQ flow uses to map fields between objects. This job is critical for obtaining the latest field mappings for new fields.

You can run the Field Maps Maintenance job as part of the upgrade process when you want to restore changes to the default field mappings back to factory settings.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

This job deletes any custom field mappings, so before running this job, record any mappings you have added and edited so that you can restore them on the next upgrade of Salesforce Industries Communications after running this job.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d322621e41">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d322621e47">
            <p style="margin-bottom:0;">All releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e41 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e47 ">
            <p style="margin-bottom:0;"><span class="apiname">processFieldMapperData</span> in <span class="apiname">TelcoPostInstall</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e41 ">
            <p style="margin-bottom:0;">Where to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e47 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e41 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e47 ">
            <p style="margin-bottom:0;">High risk: Completely removes existing field mappings and restores the default mappings.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e41 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e47 ">
            <p>Do not run the Field Maps Maintenance job on any environment without proper planning.</p>
            <p style="margin-bottom:0;">Never run the Field Maps Maintenance job on live production environments.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e41 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e47 ">
            <ul>
              <li>
                <p>After planning and documenting existing field mappings</p>
              </li>

              <li>
                <p>To restore or recreate default field mappings</p>
              </li>

              <li>
                <p>After upgrades that introduce new fields to map</p>
              </li>

              <li>
                <p>On development or test environments, and then on production environments, but not on live production environments</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e41 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d322621e47 ">
            <p>If you have custom mappings to retain, record your customization details before running the Field Maps Maintenance job.</p>
            <p>You can use the Field Maps Maintenance job as a restore job.</p>
            <p>The Field Maps Maintenance job may be helpful for troubleshooting, for example, to resolve issues in Industries Cart.</p>
            <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_mapping_fields_using_field_mapper.htm&amp;type=5&amp;language=en_US" target="_blank">Mapping Fields Using Field Mapper</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>