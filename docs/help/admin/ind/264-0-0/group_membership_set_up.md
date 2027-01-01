---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d2eabbea24d569250d0e49165126ac10a853ba3665dd6a5a13b8d650e8517d
title: Set Up Group Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcfa7282ad6ac560fd24547883d9230d32dbcc020b010aa57b55fb211a80ef99
description: To create and manage relationships, turn on prerequisite settings and Group Membership. Group Membership enables the Account Account Relationship, Contact Contact Relationship, Party Role Relationship, and Party Relationship Group objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Group Membership

To create and manage relationships, turn on prerequisite settings and Group Membership. Group Membership enables the Account Account Relationship, Contact Contact Relationship, Party Role Relationship, and Party Relationship Group objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

## Prerequisites for Group Membership

Complete the prerequisites before enabling Group Membership.

1. Turn on person accounts.
    
    See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
2. Assign the person account record type to user profiles.
    
    See [Assign Record Types and Page Layouts in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US).
3. Turn on contacts to multiple accounts and update your page layouts. Contact to multiple accounts enables the Account Contact Relationship object.
    
    See [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US).
4. Set up field-level security for the Name, Phone, and Email fields on the Contact object so that users can read these fields when they use the guided flows for Group Membership and Households.
    
    See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US).

## Enable Group Membership

To enable relationship objects, turn on Group Membership.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2662e165">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2662e165 ">To enable Group Membership settings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2662e165 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Group Membership, and then select **Group Membership Settings**.
2. Turn on group membership.

#### See Also

- [Discover Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_discover.htm&release=264.0.0&type=5 "Group Membership gives you the flexibility to organize relationships between people and organizations in meaningful ways. Create households or other groups and track relationships between individuals by using standard objects that are made for this purpose.")
- [_Developer Documentation_: Party Relationship Groups Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/psc_data_model_party_relationship_groups.htm)