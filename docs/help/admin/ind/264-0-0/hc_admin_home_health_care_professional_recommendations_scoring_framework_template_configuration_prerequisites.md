---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e7ee40129ed174e76aec9d7d50aef48123302b05732cadc6d19173c39482801
title: Create a Custom Field and Object to Store the Target Variable and Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_care_professional_recommendations_scoring_framework_template_configuration_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_scoring_framework_template_configuration_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 616ac5baa831e181b1e736be1c132ca6b27848444e7522e5d7ac35dfdf75d8f4
description: Before you create a CRM Analytics template configuration in Scoring Framework, create a custom field on the Care Service Visit object to store the target variable and a custom object to store details of the recommended care professionals.
products:
  - Health
release: "264"
---
# Create a Custom Field and Object to Store the Target Variable and Recommendations

Before you create a CRM Analytics template configuration in Scoring Framework, create a custom field on the Care Service Visit object to store the target variable and a custom object to store details of the recommended care professionals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242910e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242910e66 ">To create custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242910e66 "> Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242910e66 ">To create custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242910e66 "> Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create a custom field on the Care Service Visit object to store the target variable.
    
    1. Select **Number** as the field type.
    2. Enter Care Professional Customer Satisfaction as the field label.
    
    The custom field’s API name is auto-populated as Care\_Professional\_Customer\_Satisfaction\_\_c.
2. Create a custom object to store details of the recommended care professionals.
    
    1. Enter Recommended Care Professional as the label.
    2. Enter Recommended Care Professionals as the plural label.
    
    The custom object’s API name is auto-populated as Recommended\_Care\_Professional\_\_c.
3. Create a custom field on the Recommended Care Professional object to store the account ID of the recommended care professional.
    1. Select **Lookup Relationship** as the field type.
    2. Select **Account** as the related object.
    3. Enter Account as the field label.
        
        The field’s name is auto-populated as Account.
    4. Change the field’s name to Account\_ID.
4. Create a custom field on the Recommended Care Professional object to store the service resource ID of the recommended care professional.
    1. Select **Lookup Relationship** as the field type.
    2. Select **Care Resource** as the related object.
    3. Enter Care Resource as the field label.
        
        The field’s name is auto-populated as Care\_Resource.
    4. Change the field’s name to Service\_Resource\_ID.
5. Create a custom field on the Recommended Care Professional object to store the score of the recommended care professional.
    1. Select **Number** as the field type.
    2. Enter Recommendation Score as the field label.
        
        The custom field’s API name is auto-populated as Recommendation\_Score.

#### See Also

- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)
- [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US)