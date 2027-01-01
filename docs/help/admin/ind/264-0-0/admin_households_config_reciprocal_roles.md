---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e49cb39bd8b6142bae7c5234862ec1cadf97e0f8083eedfade7250abbdd1b526
title: Configure Reciprocal Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_households_config_reciprocal_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_households_config_reciprocal_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c4f70fbf8ed970ffdabdfa41ab1c788b678148a4acbc60997a3946b8f50fc21
description: Within a relationship, a reciprocal role is the role of one entity relative to another entity. For example, husband and wife, or caregiver and patient. We provide commonly used reciprocal role records. You can add reciprocal role records to specify more granular roles for extended families, specific types of caregivers, or various professional affiliations.
products:
  - Health
release: "264"
---
# Configure Reciprocal Roles

Within a relationship, a reciprocal role is the role of one entity relative to another entity. For example, husband and wife, or caregiver and patient. We provide commonly used reciprocal role records. You can add reciprocal role records to specify more granular roles for extended families, specific types of caregivers, or various professional affiliations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note A user must have access to the Contact Role record type to add reciprocal roles.

1. You can add reciprocal roles in the Create Contact-Contact Relationship modal on the Household tab. In the Related Role, select **\+ New Reciprocal Role**.
2. Enter the name of the role. For example, Parent.
3. Enter the name of the reciprocal role. For example, Child.
4. Save your work.
    
    When a guest user provides information that triggers the creation of a contact-to-contact-relationship record, the inverse contact-to-contact relationship isn’t created, even if the createinverserole flag is on. To avoid getting an error when that happens, go to **Setup** | **Custom Settings** | **Industries Application Config**, and create a record for the guest user profile with Create Inverse unchecked.

#### See Also

- [Enable Users to Add Reciprocal Roles](https://help.salesforce.com/s/articleView?id=ind.record_settings_reciprocal_role.htm&release=264.0.0&type=5 "To enable your users to create reciprocal roles, grant them access to the contact role record type.")