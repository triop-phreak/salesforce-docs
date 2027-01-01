---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c294aeabc2a9441167af2bc277879cb3ad3cc631dfdb589032bb3d6c41e4dab0
title: Mobile App Configuration for Enablement Coaching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_mobile_app_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_mobile_app_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7cc915f2cc7e43a80d8fb0b1097e662d14eae3e0cc76c75ebf523175775a5b6
description: Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Enablement Coaching

Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d214173e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214173e64 ">To set up Life Sciences Customer Engagement data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214173e64 ">Life Sciences Commercial Admin permission set</td>

        </tr>
      </tbody>
    </table>

To enable offline access and improve performance for the objects that support Enablement Coaching in the Life Sciences Cloud mobile app, create these object metadata cache configurations.

 
| Object | Type |
| --- | --- |
| LifeSciStagePath | DATA |
| LifeSciStageObject | DATA |
| LifeSciStageValue | DATA |
| LifeSciStageOperation | DATA |
| LifeSciStageAction | DATA |
| LifeSciStageOperationAction | DATA |
| LifeSciStageOperationCondn | DATA |
| User | DATA |
| UserAdditionalInfo | DATA |
| EnablementCoaching | DATA |
| EnablementCoachingAttendee | DATA |
| EnablementCoachingSession | DATA |
| Assessment | DATA |
| AssessmentDefinition | DATA |
| AssessmentQuestion | DATA |
| AssessmentQuestionVersion | DATA |
| AssessmentQstnVerChoice2 | DATA |
| AssessmentQuestionResponse | DATA |
| AssessmentStagedData | DATA |
| OmniProcess | DATA |
| OmniProcessElement | DATA |
| OmniProcessAsmtQuestionVer | DATA |
| OmniScriptSavedSession | DATA |
| Attachment | DATA |

For more information, see [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&type=5&language=en_US).

See Also: [Synchronization Management Guidelines and Best Practices](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_guidelines.htm&type=5&language=en_US)