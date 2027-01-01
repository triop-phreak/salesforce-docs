---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a52d6bf3827fe8d36620df9d0096ed86fd953c967618500060e1f27b1ebf78c
title: User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c623ced3bc58583e2e32153e42fd3f0d02365d0ccf0ed68bea1017319efe831
description: Profiles define how users access objects and data and determine the actions that the users can perform while using the app. Create and map specific user profiles during app installation.
products:
  - Consumer Goods
release: "264"
---
# User Profiles

Profiles define how users access objects and data and determine the actions that the users can perform while using the app. Create and map specific user profiles during app installation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

To give your users access to features, assign relevant permission sets. However, some configurations are available only on profiles, such as page layout assignments or default record type assignments. So, make sure you assign the correct profile to your users.

Clone a user profile such as Standard User and create a user profile. Ensure that every user profile is assigned the Salesforce license.

 
| Profile | Description |
| --- | --- |
| CGCloud\_Standard\_Batch\_User | Assign this profile to user to run batch processes and update Salesforce data through the CG Cloud processing service. |
| CGCloud\_User\_Profile\_Standard | Assign this profile to users who work with the system, such as KAM, claim user, and fund user. |