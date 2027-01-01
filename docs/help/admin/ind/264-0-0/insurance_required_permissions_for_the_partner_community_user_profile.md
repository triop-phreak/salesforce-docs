---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cf648ccc21138dfc02a9a3f6632fce021885e50fb734aa5ee180120b8bff76b
title: Required Permissions for the Partner Community User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_required_permissions_for_the_partner_community_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_required_permissions_for_the_partner_community_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 093919377999395027b8283ac19ec87e4d1a76275c90785507d8ac49c01dcdcd
description: You can add a number of permissions to the Partner Community User profile to grant Partner Community Users access to important information.
products:
  - Insurance
release: "264"
---
# Required Permissions for the Partner Community User Profile

You can add a number of permissions to the Partner Community User profile to grant Partner Community Users access to important information.

This task is optional and should only be completed if you have Partner Community users.

1. From **Setup**, in the **Quick Find** box, enter Permission Sets.
2. Click **Permissions Sets**.
3. Click **New**.
4. Enter a **Label** and **API Name**.
5. From the **License** dropdown, select **Partner Community**.
6. Click **Save**.
7. In the **Apps** section, click **Object Settings**.
8. Click the object.
9. Click **Edit**.
10. In **Object Permissions** enable the appropriate permissions, for example, **Read**, **Create**, **Edit** , and **Delete**.
11. In **Field Permissions**, enable the appropriate permissions, for example, **Read Access** and **Edit Access**.
12. Repeat the previous three steps for each of these custom objects and fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146200e191"> Object </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146200e194"> Field </th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d146200e197"> Permissions to Set </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  <strong class="uicontrol">Create</strong>
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  <strong class="uicontrol">Read</strong>
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  <strong class="uicontrol">Edit</strong>
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  <strong class="uicontrol">Delete</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Billing Account</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 "> Automatic Payment Amount </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 "> Bill Due Date </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 "> X </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 "> Bill Status </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 "><strong class="uicontrol">Group Census Member Plan</strong> Note: Access to this object is only required for users that work with Group Benefits.</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">&nbsp;</td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e197 ">X</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e197 ">X</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e197 ">X</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e197 ">X</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Help Product Relationships</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Attribute Selected Values
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Party Number
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Party Spec Id
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Party
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Premium
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Premium
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Total Sum Insured
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Insured Item Parties</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Attribute Selected Values
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Help Product Relationship
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Insured Items</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Attribute Selected Values
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Held Product Relationship
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Item Number
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Item Spec
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Parent Insured Item
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Policy Insured Item Spec
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Premium
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Total Sum Insured
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Parties</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Policy Coverages</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Attribute Selected Values
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Coverage Spec
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  End Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Item
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Party
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Policy Coverage Spec
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Premium
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Premium </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Prorated Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Start Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Policy Pricing Adjustments</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Adjustment Type
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Applicable Item Type
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Coverage
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Insured Item
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Party Relationship
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax/Fee Id
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Transaction
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Product Child Item</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Product Taxes and Fees</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Quote Pricing Adjustments</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Adjustment Type
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Quote Item
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax/Fee Id
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Statements</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Balance Due
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Due Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Fee Due
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Previous Balance
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Statement Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Statement Period End Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Statement Period Start Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax Due
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">
                  <strong class="uicontrol">Transactions</strong>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">

                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Fee Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Post Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Statement Id
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Tax Amount
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Transaction Date
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Transaction Number
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e191 ">

                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d146200e194 ">
                  Type
                </td>

                <td data-label="Permissions to Set" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">
                  X
                </td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d146200e197 ">

                </td>

              </tr>
            </tbody>
          </table>