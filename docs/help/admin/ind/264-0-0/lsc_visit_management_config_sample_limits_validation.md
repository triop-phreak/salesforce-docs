---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d8687c992a84a66e1b4fbe5155880958e2b3c712137641aedbbb2e378560d6
title: Configure HCP Sample Limits Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_sample_limits_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_sample_limits_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 143336ee58313ae108312e004e2d224d41a1c09b3318d99adf1ec0bc152598e0
description: Enforce regulatory or company limits on the number of samples a healthcare professional can receive within a specific time period.
products:
  - Life Sciences
release: "264"
---
# Configure HCP Sample Limits Validation

Enforce regulatory or company limits on the number of samples a healthcare professional can receive within a specific time period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d196980e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196980e72 ">Create and manage sample limit templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196980e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196980e72 ">Access the Admin Console to enable sample limits validation and activate trigger
              handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196980e72 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that sample limits templates are set up for sample products and initialized for healthcare professionals. See [Sample Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits.htm&language=en_US).

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Select **Admin Console**, and then select **Visit Administration**.
3. Select **Visit Settings**.
4. In the Samples and Items Settings section, select **Validate sample limits**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Validation logic, such as error or warning modes, is defined within specific sample limit template records rather than global settings.
5. Return to the **Admin Console** and select **Trigger Handler Administration**.
6. Activate the **CalculateShippedQuantityHandler** trigger handler.
    
    This handler updates the remaining quantity for sample limits by using the shipped quantity in Direct to Practitioner records.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")