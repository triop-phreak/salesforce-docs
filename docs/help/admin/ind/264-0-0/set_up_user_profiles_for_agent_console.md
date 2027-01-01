---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96f7a4d324fba332ff01afb001db4430e4e23c680dd94979e260b1dedf37fa3f
title: Set up Access for Agent Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_user_profiles_for_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_user_profiles_for_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 023f2fd74224fe91ca08a89559da60fa22ab8e7c13506c2d2a3782772094867c
description: Agent Console is built for the service representative persona. Add the right permission sets for the admin and the service representative permission set groups, and assign them to users to allow access to Agent Console.
products:
  - Energy and Utilities
release: "264"
---
# Set up Access for Agent Console

Agent Console is built for the service representative persona. Add the right permission sets for the admin and the service representative permission set groups, and assign them to users to allow access to Agent Console.

## Assign Permission Sets to the Administrator

Assign permission sets to yourself as the system admin to access Agent Console features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46263e72">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e72 ">To create user profiles and users:</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e72 ">Energy &amp; Utilities Cloud Features</td>
              </tr>
            </tbody>
          </table>

Assign these permission sets to the admin to access Agent Console features.

- Energy & Utilities Cloud Features
- Energy & Utilities Cloud Billing Account
- Energy & Utilities Cloud Interest Tag
- Energy & Utilities Cloud Arc Graph
- Energy & Utilities Cloud IDV
- Industry Service Excellence
- OmniStudio User
- Product Catalog Management Designer
- Prompt Template Manager
- Einstein for Service Innovations
- Prompt Template User
- Einstein for Service Innovations
- Program and Benefit Management Access
- EAndU Cloud Program Access
- EAndU Cloud Usage Impact Access

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click your username.
3. Click Permission Set Assignments.
4. Click Edit Assignments.
5. Move the required permission sets from the Available Permission Sets column to the Enabled Permission Sets column. For example, move Energy & Utilities Cloud Features to the Enabled Permission Sets column.
6. Save your changes.

## Assign Permission Sets to Service Reps

Grant your service reps access to Agent Console features by assigning permission sets to the service reps. You can use any service rep user profiles already in your Salesforce org, or you can create one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46263e221">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e221 ">To create user profiles and users:</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e221 ">Energy &amp; Utilities Cloud Features</td>
              </tr>
            </tbody>
          </table>

You can assign these permission sets to service reps to give them access to the Agent Console features:

- Energy & Utilities Cloud Features
- Energy & Utilities Cloud Billing Account
- Energy & Utilities Cloud Interest Tag
- Energy & Utilities Cloud Arc Graph
- Energy & Utilities Cloud IDV
- Industry Service Excellence
- Omnistudio User
- Prompt Template User
- Einstein for Service Innovations
- Prompt Template User
- Einstein for Service Innovations
- Program and Benefit Management Access
- EAndU Cloud Program Access
- EAndU Cloud Usage Impact Access
- Outcome Management

Follow these steps to create a new permission set group, add the right permission sets to it, and then assign the permission set group to service reps.

1. From Setup, find and select **Permission Set Groups**.
2. To create a permission set group for reps, click **New Permission Set Group**
    
    Alternatively, you can select an existing permission set group for your reps.
3. Enter a name for the permission set group and save your changes.
    
    For example, enter Service Rep.
4. Click **Permission Sets in a Group**, and then click **Add Permission Set**.
5. Select the required permission sets, click **Add**, and then click **Done**.
6. On the permission set group page, click **Manage Assignments**.
7. Click **Add Assignments**, and then select the user names that you want to assign as reps.
8. Click **Assign**, and then click **Done**.

## Access to Record Alerts

Record Alerts help users decide what needs immediate or imminent attention.Set up Record Alerts to keep service reps informed about critical updates in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Salesforce users can scan records for notifications that show information from your org or from alerts that are stored in Salesforce. See [Grant access to record alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts_access.htm&type=5&language=en_US).

## Sharing Settings for Agent Console Objects

Review the organization-wide default sharing settings to understand the minimum level of access for each object in Energy and Utilities Cloud. You can extend the default level of access to both internal and external users. You can also use permission sets, sharing rules, role hierarchies to fine-tune access beyond the organization-wide default options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

Review the recommended level of access for both internal and external users for the Agent Console. Note that these are recommendations and you can modify the access based on your business structure and requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46263e461">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46263e464">Recommended Minimum Level of
                  Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Account and Contract</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Product</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Case</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Billing Account</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Energy Service Agreement</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Service Point</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e461 ">Location</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e464 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note To use Generative AI features in Agent Console, you must set organization wide defaults for Self-Service Portal objects to the recommended minimum level of access. See [Sharing Settings for Self-Service Portal Objects](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_user_profiles_for_self-service_portal.htm&type=5&language=en_US).

## Grant Object Field Access for Agent Console

Grant the system administrator and service rep profiles access to the Account Number field in the Account object.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46263e649">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e649 ">To grant object field access:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46263e649 ">Energy &amp;
                  Utilities Cloud Features</td>

              </tr>
            </tbody>
          </table>

1. From the object management settings for account, go to **Fields & Relationships**.
2. In the Quick Find box, enter Account Number, and then click **Account Number**.
3. Click **Set Field-Level Security**.
4. For the System Administrator and the profile of the Agent Console user, select **Visible**.
5. Save your changes.

See Also: [Find Object Management Settings in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_lex.htm&type=5&language=en_US)