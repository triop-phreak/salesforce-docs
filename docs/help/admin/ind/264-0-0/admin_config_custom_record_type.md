---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b7534258d78ba8a52a1a39f26dc0b7e1be5f61028f7e2df00b936d3966d194
title: Configure Custom Record Types for Individuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_config_custom_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_config_custom_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62efbd417c90c19762b079f4c31f30e7c003b569b1675cf3cf81eb6902f0b3b2
description: Health Cloud gives you the flexibility to configure custom record types for individuals.
products:
  - Health
release: "264"
---
# Configure Custom Record Types for Individuals

Health Cloud gives you the flexibility to configure custom record types for individuals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

Most Health Cloud features are designed to use person accounts to model patients, members, and practitioners. Organizations, such as hospitals or medical practices, are modeled as accounts. You can configure other custom record types if you need them for individuals or groups, based on the default record type provided by Health Cloud.

1. From **Setup**, enter Custom Metadata in the Quick Find box, then select **Custom Metadata Types**.
2. In the list of custom metadata types, click **Manage Records** next to the Individual Record Type Mapper custom settings.
3. Click **New** to create the mapping record.
4. Enter Person Account as the label for the mapping record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The first label you enter must be Person Account. You can choose the names for all subsequent record types.
5. You must have at least one mapping record using this label. This mapping is used by Health Cloud to create records.
6. For **Individual Record Type Name**, enter a name for the record type. This field is only for administrator use. The name can be the same as the label.
7. In the **Account Record Type** field, enter the name of a valid person account record type that you want to use in this mapping. You can use the default person account record type or one that you’ve created.
8. (Optional) If you’re using a Developer Edition org, enter the org namespace for your org (not the package namespace) in the **Record Type Namespace (Account)** field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you aren’t using a Developer Edition org, ensure that the **Record Type Namespace (Account)** field is blank.
9. Leave the **Contact Record Type** field blank. Person accounts don’t use the contact record type.
10. Leave the **Record Type Namespace (Contact)** field blank.
11. Save your work.

#### See Also

- [Health Cloud Developer Guide: IndividualRecordTypeMapper](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_api_mdt_individual_record_type_mapper.htm)