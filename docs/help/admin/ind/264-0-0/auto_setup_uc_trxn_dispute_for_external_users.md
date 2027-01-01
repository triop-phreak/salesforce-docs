---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33aa6ed8db46216a50fed1e79015dadb0b409bd4bbe14d75b131ae4de03efe42
title: Set Up Transaction Dispute Service Process for External Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_setup_uc_trxn_dispute_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_setup_uc_trxn_dispute_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbd7b9dea3647c189c0013253faff190a791fdf3ba05da8b8a5a4c1cff595651
description: Set up the Transaction Dispute service process for the customer community plus users. Create a user profile, assign the required permissions and set up the Experience Cloud site.
products:
  - Automotive
release: "264"
---
# Set Up Transaction Dispute Service Process for External Users

Set up the Transaction Dispute service process for the customer community plus users. Create a user profile, assign the required permissions and set up the Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135426e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135426e74 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135426e74 ">Manage External Users, and Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Make sure you have the Customer Community Plus license for Experience Cloud added to your org.

## Create a User Profile

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Clone the Customer Community Plus User profile.
3. Enter a name and save your changes.
4. Under General User Permissions, assign these permissions.
    - Run Decision Matrices
    - Run Expression Sets
    - Run Decision Tables
    - Run Flows
5. Under Standard Object Permissions, give Read, Create, and Edit access for these objects.
    - Case
    - Decision Matrices
    - Documents
    - Document Checklist Items
    - Service Catalog Requests
    - Service Catalog Request Related Items
    - Received Documents
    - Received Document Types
6. Save your changes.

## Clone the Vehicle and Asset Finance Foundation for Experience Cloud Permission Set

1. From Setup, search for and select **Permission Sets**.
2. Select Vehicle and Asset Finance Foundation for Experience Cloud.
3. Go to Object Settings.
4. Select Dispute and click **Edit**.
5. Provide Edit access to all the fields.
6. Save your changes.
7. Similarly, provide Edit access to all the fields in the Dispute Item object.

## Create a Customer

1. From Action Launcher, search for and select **Accounts**.
2. Select a Person Account record that you want to enable as a customer user.
3. From the dropdown, select Enable Customer User.
4. On the New User page in Setup, for Profile, select the cloned profile created in the Create a User Profile task.
5. Under Permission Set Assignments, click **Edit Assignments** and assign these permission sets to the user.
    - Automotive foundation For Experience Cloud
    - Document Checklist
    - Industry Service Excellence
    - Omnistudio Experience Cloud User
    - Omnistudio User
    - Unified Catalog Community User
    - The cloned Vehicle and Asset Finance Foundation for Experience Cloud permission set
6. In Setup, search for and select **Sharing Settings**.
    1. Click **Edit**.
    2. Enable Sharing of these entities in such a way that the community user is able to access the records created during the case creation process.
        
        See [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US).
        
        - Case
        - Documents
        - Document Checklist Items
        - Service Catalog Requests
        - Received Documents
        - Received Document Types
    3. Enable Sharing of these entities in such a way that the community user is able to access appropriate records.
        
        See [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US).
        
        - Account
        - Contact
        - Decision Matrices
        - Financial Account Transaction
        - Financial Account
        - Product2
        - Omni Assessment Task
        - Omni Component Error Log
        - Omni DataPack
        - Omni Data Transformation
        - Omni Electronic Signature Template
        - Omni Global Auto Number
        - Omni Process
        - Omni Process Assessment Question Version
        - Omni Process Omni Assessment Task
        - Omni Process Transient Data
        - OmniScript Saved Session
        - Omni UI Card
7. Save your changes.

### Create an Experience Cloud Site

1. Create a Digital experience site and assign the customer user profile as a member.
    
    For detailed steps, see [Create an Experience Cloud Site for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_experience_cloud_create_site.htm&release=264.0.0&type=5 "Use Experience Cloud to give your partners or customers access to Automotive capabilities. You can use the predefined template, which includes the Automotive objects, to create a site for partners or customers. You can also use an existing site in your org, or create a site from scratch and add the Automotive objects to your Experience Cloud site.").
2. Add the Orchestration Work Guide component to the Case page.
    1. Open a Case record page.
    2. From Setup, click **Edit Page**.
    3. Drag and drop the Orchestration Work Guide component from the Components panel.
    4. Save and activate your changes.
3. Set up a sharing set for Service Catalog Request records.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
    2. In the Sharing Sets related list, click **New**.
    3. Enter a label for the sharing set.
    4. In the Select Profiles section, select your cloned community user profile and click **Add**.
    5. Under Select Objects, select **Service Catalog Request**, and then click **Add**.
    6. In the Configure Access section, configure access for the selected profile and object.
    7. Next to Service Catalog Request, click **Set Up**.
    8. For User, select **Account**, for Target Service Catalog Request, select **Case.Account**, and for Access Level, select **Read Only**.
    9. Click **Update**.
    10. Save your changes.
4. Configure the Service Requests component to let your portal users view and track their existing service requests.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Next to your Experience Cloud portal, click **Builder**.
    3. Drag and drop the Service Requests component from the Components panel onto your page.
    4. In the Service Requests dialog, for URL Path Name, enter the URL name that you entered when configuring your Client Portal.
    5. Preview and publish your changes.