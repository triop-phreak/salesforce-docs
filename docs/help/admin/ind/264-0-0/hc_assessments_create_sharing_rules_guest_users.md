---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ebb9a8ce9c4cf729425fd7ccde97e888d5fb8cdc6a413d3593b60799c67ed9
title: Set Up Sharing Settings for Assessments on Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessments_create_sharing_rules_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessments_create_sharing_rules_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9544235bc40a7e90d209b777978d309702a40e1310ef0def7793d38347545ec4
description: Create a sharing rule that gives guest users access to Omnistudio processes. Create a sharing set that gives authenticated users access to assessment objects.
products:
  - Health
release: "264"
---
# Set Up Sharing Settings for Assessments on Experience Cloud Sites

Create a sharing rule that gives guest users access to Omnistudio processes. Create a sharing set that gives authenticated users access to assessment objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud Customer Community or Health Cloud Customer Community Plus license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49552e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49552e60 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49552e60 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49552e60 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49552e60 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

1. Give guest users access to the Omnistudio processes required to complete assessments.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. From the **Manage sharing settings for** dropdown list, select **Omni Processes**.
    3. Next to Omni Process Sharing Rules, click **New**.
    4. Enter a label such as OmniProcess Guest User Role.
    5. For the Rule Type, select **Guest user access, based on criteria**.
    6. In the Criteria section, select the Field as **Active**, the Operator as **equals**, and the Value as **True**.
    7. In the Select the users to share with section, select the Omnistudio guest user profile.
    8. In the Select the level of access for the users, select **Read Only**.
    9. Save your changes.
2. Give authenticated users access to the assessment objects required to complete assessments.
    1. From Setup, enter Digital Experiences in the Quick Find box, then select **Settings**.
    2. In the Sharing Sets related list, click **New**.
    3. Enter a label such as Assessment Objects for Authenticated Users.
    4. Select the profile you created for authenticated users on Experience Cloud sites. If you haven’t already created this profile, see [Configure Assessment Access for Authenticated Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_permission_authenticated_users.htm&release=264.0.0&type=5 "Create a profile and user record for external users who log in to an Experience Cloud site and access assessments. Then create and assign the permissions required to access assessments.").
    5. Select the Assessment and Assessment Envelope objects.
    6. Configure Read Only access for each object.
    7. Save your changes.

#### See Also

- [_Salesforce Help_: Create Criteria Based Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_criteria.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US)