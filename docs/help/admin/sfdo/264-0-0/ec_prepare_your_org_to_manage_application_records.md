---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17f5f47b6edc585e0f0053d73201d29dc194171159ddb0fe97803509ddca30ce
title: Prepare Your Org to Manage Application Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prepare_your_org_to_manage_application_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_your_org_to_manage_application_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 920028c058944d57782c202fea76e2cbfd25668d0e1c530dad3b9faef88f6829
description: Set up features, record types, page layouts, and components to manage application records in Education Cloud.
products:
  - Education
release: "264"
---
# Prepare Your Org to Manage Application Records

Set up features, record types, page layouts, and components to manage application records in Education Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95725e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95725e78 ">To set up features, record types, page layouts, and components to manage application
              records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95725e78 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

## Enable Name Suffixes and Middle Names

To save suffixes and middle names so that they can be autofilled in future applications, enable name suffixes and middle names.

1. From Setup, in the Quick Find box, enter User Interface, and then select **User Interface**.
2. Select **Enable Middle Names for Person Names**.
3. Select **Enable Name Suffixes for Person Names**.
4. Save your changes.

## Define State and County Picklists

So that applicants can use the lookup fields in the application for states and countries, configure state and country picklists in Salesforce. See [Configure State and Country/Territory Picklists](https://help.salesforce.com/s/articleview?id=xcloud.admin_state_country_picklists_configure.htm&type=5).

## Set Up an Individual Application Record Type

1. Create the individual application record type.
    1. From the object management settings for individual application, go to **Record Types**.
    2. Click **New**.
    3. Enter a record type label, and then press Tab to automatically fill the record type name.
    4. Select the profiles that you want to grant access to this record type.
    5. Select the page layout that users with this profile see for records with this record type.
    6. Save your changes.
2. Configure the application record type.
    1. From Setup, in the Quick Find box, enter Feature Settings, and then select **Application RecordType Config**.
    2. Click **New Application RecordType Config**.
    3. Enter a label.
    4. For Application Usage Type, select **Education Cloud**.
    5. For Object Name, select **Individual Application**.
    6. For Record Type Name, enter the label for the record type that you previously created.
    7. Save your changes.

## Configure the Program Term Application Timeline Page Layout

1. From the object management settings for Program Term Application Timeline, go to Page Layouts.
2. Click **Program Term Application Timeline Layout**.
3. Drag the **Action Plan Template Version** field to the information section of the page layout.
4. Save your changes.

## Configure the Individual Application Page Highlights Component

1. Open the individual application record page.
    1. From the object management settings for individual application, go to **Lightning Record Pages**.
    2. Click **Individual Application Record Page**, and then, for Lightning Page Detail click **Edit**.
2. Configure the highlights panel.
    1. Click the **Highlights Panel** component.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note If you started using Education Cloud before Summer '23, remove the **EDUAdmissionsIndividualApplicationHighlightsPanel** Flexcard below the **Highlights Panel** component.
    2. In the properties panel, make sure that **Show as collapsed (desktop only)** is unchecked.
    3. For Set Fields Using Compact Layouts, click **System Default**.
3. Create a compact layout.
    1. Click **Clone**.
    2. Enter a label and name.
    3. Add the fields that you want to show to the Selected Fields column. We suggest **Account**, **Contact**, **Learning Program**, **Academic Term**, and **Application Type**.
    4. Save your changes.
4. Assign the compact layout.
    1. Click **Compact Layout Assignment**.
    2. For Primary Compact Layout, select the layout that you created in the previous steps.
    3. Save your changes.

In Lightning App Builder, refresh the individual application record page and make sure that the new layout is selected for Set Fields Using Compact Layouts.

## Add a Status Path to the Individual Application Record Page

1. Create a path on the Individual Application object that references the Application Status picklist. See [Guide Users with Path](https://help.salesforce.com/s/articleview?id=sales.path_overview.htm&type=5).
2. Add the path to the individual application record page.
    1. From the App Launcher, find and select **Individual Applications**.
    2. Open an individual application record.
    3. Click **Setup**, and then select **Edit Page**.
    4. Drag the **Path** component to the page and save your changes.
    5. Click **Activate**.
    6. Click **Assign as Org Default**, and then click **Next**.
    7. Save your changes.

## Add Item Status Summary to the Individual Application Record Page

1. In Omnistudio, clone and activate the EDUAdmissionsApplicationItemsContainer Flexcard. See [Use Omnistudio with Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_considerations_for_using_omnistudio_with_education_cloud.htm&release=264.0.0&type=5 "Get prepared to use Omnistudio with Education Cloud.").
2. Add the Flexcard to the individual application record page.
    1. From the App Launcher, find and select **Individual Applications**.
    2. Open an individual application record.
    3. Click **Setup**, and then select **Edit Page**.
    4. Drag the **Flexcard** component to the page.
    5. For Flexcard Name, enter EDUAdmissionsApplicationItemsContainer.
    6. Adjust component visibility as required.
    7. Save your changes.

## Set Access for Learning Program Field on Individual Application

Give users who verify, review, or decide on applications read access to the Learning Program field on the individual application object. See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleview?id=platform.users_fields_fls.htm&type=5).