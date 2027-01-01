---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f163e1591271d6d9dae5ceaad20737045fce097e7e35f1e1fccce2c8395f20cf
title: Unmetered Platform Developer and Admin AI User Permission Set License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_psl_unmetered.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 355ffd560fff111d74a5e78d61277622eaf6f522e41a8e939a05b912d96959dd
description: The Unmetered Platform Developer and Admin AI User permission set license provides access to unmetered Agentforce Vibes and certain AI-powered developer and admin tools. Unmetered usage doesn’t consume Flex credits.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Unmetered Platform Developer and Admin AI User Permission Set License

The Unmetered Platform Developer and Admin AI User permission set license provides access to unmetered Agentforce Vibes and certain AI-powered developer and admin tools. Unmetered usage doesn’t consume Flex credits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions. Requires each user to have the Platform AI Developer and Admin Unmetered add-on.</td></tr></tbody></table>

Before assigning the Unmetered Platform Developer and Admin AI User permission set license to users, turn on the feature and assign users access to it. For specific setup steps, see the feature’s help.

After turning on the feature and assigning user access, give users unmetered usage of the supported feature.

- Assign the Unmetered Platform Developer and Admin AI User permission set license to users.
- Create a permission set that enables the feature’s system permission and assign it to users. For a list of each feature’s specific system permission, see the [table](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&release=264.0.0&type=5) at the end of this topic.

For information about assigning these usage-based permissions, see [Configure Unmetered User Based AI Permissions.](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US)

## Other Considerations

Keep these considerations in mind as you assign the Unmetered Platform Developer and Admin AI User permission set license.

- The permission set license is a per-user license, meaning that each user receives a unique permission set license seat assignment.
- Usage is logged with each user request to the AI model or token used.
- Users who exceed their premium monthly limits can continue using an included AI model. If they select to use Flex credits, they can continue using the premium model. At the start of each month, the monthly limits reset, giving the user unmetered access to the premium AI model.

In addition, for each feature using the Unmetered Platform Developer and Admin AI User permission set license, make sure to assign all other required permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.929824561403507%">
          <col style="width:31.578947368421044%">
          <col style="width:46.49122807017543%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47702e107">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47702e110">Other Required Permission Set Licenses</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47702e113">Other Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47702e107 ">Agentforce Vibes</td>

            <td data-label="Other Required Permission Set Licenses" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47702e110 ">Agentforce Platform Developer and Admin</td>

            <td data-label="Other Required Permissions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47702e113 ">
              <p>Create a permission set group that assigns all of these permissions to users.</p>
              <ul>
                <li>Agentforce Developer and Admin Tools permission set <p>AND</p>
                </li>

                <li>Customize Application OR Modify Metadata<p>AND</p>
                </li>

                <li>Provides access to unmetered Agentforce Vibes and AI-powered developer and admin
                  tools</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here are the unmetered usage limits by supported feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47702e165">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47702e168">Rate Limit</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d47702e171">Monthly Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47702e165 ">Agentforce Vibes</td>

            <td data-label="Rate Limit" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47702e168 ">30 calls per minute per user</td>

            <td data-label="Monthly Limit" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d47702e171 ">
              <p>3,600 requests or 50 million tokens per user per org, whichever occurs first, with the
                premium AI model</p>
              <p style="margin-bottom:0;">10,000 requests for included models, regardless of the included AI model
                used. </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Developers_: Usage and Billing for Agentforce Vibes Considerations](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/billingnew.html)