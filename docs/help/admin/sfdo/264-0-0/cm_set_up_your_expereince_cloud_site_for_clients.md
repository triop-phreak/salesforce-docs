---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0837c78c227759a9c48431470929c2ddfb93a4e2a516bc89c5ff3cce66a8467
title: Set Up Your Experience Cloud Site for Clients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_set_up_your_expereince_cloud_site_for_clients.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_set_up_your_expereince_cloud_site_for_clients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd156143add093f3d9a2998daabfce7af4d508d33fd5f4de779f969c41e11b46
description: Create a client portal that helps clients stay on track and continue making progress on their goals.
products:
  - Nonprofit
release: "264"
---
# Set Up Your Experience Cloud Site for Clients

Create a client portal that helps clients stay on track and continue making progress on their goals.

Ready to get started? Let's create your site and set up user access.

- **[Manage the Client Site Permissions](https://help.salesforce.com/s/articleView?id=sfdo.cm_set_up_your_expereince_cloud_site_for_clients.htm&release=264.0.0&type=5)**  
    Make your site visible to others by adjusting permission sets and Apex class access.
- **[Create the Client Site](https://help.salesforce.com/s/articleView?id=sfdo.cm_set_up_your_expereince_cloud_site_for_clients.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud Site for your clients.
- **[Set Up User Access to Your Client Site](https://help.salesforce.com/s/articleView?id=sfdo.cm_set_up_your_expereince_cloud_site_for_clients.htm&release=264.0.0&type=5)**  
    Create sharing rules and use sharing sets to grant users the appropriate access to data on your client site.
- **[Modify the Action Items and Action Item Template Objects](https://help.salesforce.com/s/articleView?id=sfdo.cm_set_up_your_expereince_cloud_site_for_clients.htm&release=264.0.0&type=5)**  
    In order for the components to work correctly, make sure the Action Items object includes two specific actions as well as the status picker, and that the Action Items and Action Item Template page layouts include the description field.

## Manage the Client Site Permissions

Make your site visible to others by adjusting permission sets and Apex class access.

1. Clone the **Case Management: View** permission set. Name the clone Site Client: View.
2. Remove casemanagement from the Enabled Apps list.
3. Go back to the overview and click **Apex Class Access**.
4. Click **Edit** and add MyTeamController and MyTeamServices to the enabled classes.

## Create the Client Site

Create an Experience Cloud Site for your clients.

1. From Setup, enter Digital Experiences in the Quick Find box, and then click **All Sites**. If you haven't set up an Experience Cloud site before, click **Settings** instead.
    
    1. Select **Enable Digital Experiences**.
    2. Enter a domain name and click **Check Availability** to make sure it's not already in use. We suggest that you use something recognizable to your users, such as your organization name.
    3. Check the domain name's availability. You may need to try variations of the name until you find one that's unique.
2. Click **New**.
3. Select the Build Your Own (Aura) template.
4. Click **Get Started**.
5. Enter a name for your site.
6. Optionally, add a suffix for your site URL.
7. Click **Create**.

## Set Up User Access to Your Client Site

Create sharing rules and use sharing sets to grant users the appropriate access to data on your client site.

In order to make sure the case management components are visible to the people you want to see them, you need to set up access using sharing rules or sharing sets. You can achieve this a number of ways and be sure to consider the unique needs of your organization, but here's an example of how we would set up permissions for a client using Case plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Component Sharing Setup">
          <caption>Component Sharing Setup</caption>
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6181e245">Component</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6181e247">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6181e249">Sharing Setup</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e245 ">CM: Case Plan</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e247 ">Displays the Goals and Action Items related to a Case Plan.</td>
              <td data-label="Sharing Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e249 ">
                <p>Sharing can be done using sharing sets. For example, you could share the Case Plan based on the Contact associated to the Case Plan.</p>
                <p style="margin-bottom:0;">Fields the user will require read access on will depend on the fields in the related field sets</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e245 ">CM: Case Plan Progress</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e247 ">Displays the progress made on each Case Plan.</td>
              <td data-label="Sharing Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e249 ">
                <p>Sharing can be done using sharing sets. For example, you could share the Case Plan based on the Contact associated to the Case Plan.</p>
                <p>Suggested fields with read access:</p>
                <ul>
                  <li>
                    <p>Object: caseman__CasePlan__c</p>
                    <ul>
                      <li>
                        <p>caseman__Status__c</p>
                      </li>
                      <li>
                        <p>caseman__Contact__c</p>
                      </li>
                    </ul>

                  </li>
                  <li>
                    <p>Object: caseman__Goal__c</p>
                    <ul>
                      <li>
                        <p>caseman__CompleteActionItems__c</p>
                      </li>
                      <li>
                        <p>caseman__IncompleteActionItems__c</p>
                      </li>
                    </ul>

                  </li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e245 ">CM: Action Items</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e247 ">Displays upcoming and overdue action items (due in 7 days or less).</td>
              <td data-label="Sharing Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e249 ">
                <p>Sharing controlled by Case Plan.</p>
                <p>Suggested fields with read access:</p>
                <ul>
                  <li>
                    <p>Object: caseman__ActionItem__c</p>
                    <ul>
                      <li>
                        <p>caseman__Goal__c</p>
                      </li>
                      <li>
                        <p>caseman__DueDate__c</p>
                      </li>
                      <li>
                        <p>caseman__Status__c</p>
                      </li>
                    </ul>

                  </li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e245 ">CM: Action Item Status Picker</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e247 ">Displays the status options the client can set the record to.</td>
              <td data-label="Sharing Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e249 ">
                <p>Suggested fields with read/write access:</p>
                <ul>
                  <li>
                    <p>Object: caseman_ActionItem__c</p>
                    <ul>
                      <li>
                        <p>caseman__Status__c</p>
                      </li>
                    </ul>

                  </li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e245 ">CM: My Team</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e247 ">Displays information about the owners of the contacts case plan and program engagement records.</td>
              <td data-label="Sharing Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d6181e249 ">Sharing can be done with Sharing Settings.</td>
            </tr>
          </tbody>
        </table>

Check out [Create Sharing Rules](https://help.salesforce.com/s/articleview?id=platform.security_sharing_rules_create.htm&type=5) for more info on sharing rules and sharing sets.

## Modify the Action Items and Action Item Template Objects

In order for the components to work correctly, make sure the Action Items object includes two specific actions as well as the status picker, and that the Action Items and Action Item Template page layouts include the description field.

1. In Setup, click the Object Manager tab.
2. Click **Action Item**.
3. Select Page Layouts, then click **Action Item Layout**.
4. In the Fields panel, drag Description into your layout.
5. If you installed a version of Case Management earlier than 1.30, drag Status into the Action Item layout as well.
6. In the top panel, click **Mobile & Lightning Actions**.
7. In the description of the Salesforce Mobile and Lightning Experience Actions section, click the linked text to override the predefined actions.
8. From the top panel, drag the Post and File actions to the Salesforce Mobile and Lightning Experience Actions section.
9. Save your changes.
10. Enter Objects and Fields in the Quick Find box, and then click **Object Manager**.
11. Click **Action Item Template**.
12. Select Page Layouts and then click **Action Item Template Layout**.
13. In the Fields panel, drag Description to your layout.
14. Save your changes.