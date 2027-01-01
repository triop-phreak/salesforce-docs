---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5bd807c6147e9334be11fcec2f532d3c9f9fbed2d366fb2252b7be1c3498ebd
title: Set Up Field Service Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fso_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fso_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12fb8bac61f4df62a261a724d0ef8a72e06577469e0f8d08916e2ad5494392bf
description: Manage the daily work of your field teams from one place in your Data 360 home org. Schedule, dispatch, track service, and get key insights to keep operations efficient and customers satisfied.
products:
  - Field Service
release: "264"
---
# Set Up Field Service Operations

Manage the daily work of your field teams from one place in your Data 360 home org. Schedule, dispatch, track service, and get key insights to keep operations efficient and customers satisfied.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires the Field Service add-on license, the Field Service Tableau Next Included add-on license, and either the Tableau Next add-on license or the Tableau Next for Agentforce 1 Edition add-on license. For purchasing options, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you have the Tableau Next add-on license, turn on the Tableau platform org preference to install the app. If you have the Tableau Next for Agentforce 1 Edition add-on license, you don't need to turn on this preference.

Before you start the configuration, make sure that your environment meets the setup requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:66.66666666666666%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164059e77">Org Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164059e80">Requirements</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Org Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164059e77 ">Home org (the hub)</td>

              <td data-label="Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d164059e80 ">
                <ul>
                  <li>Provision a Data Cloud instance.</li>

                  <li>Turn on Data 360 for Field Service.<ul>
                      <li>In Setup, select <strong class="uicontrol">Salesforce Go</strong>, and search for
                        <code>Data 360 Home Org for Field Service</code>.
                      </li>

                      <li>Select <strong class="uicontrol">Get Started</strong>.</li>

                      <li>Select <strong class="uicontrol">Turn On</strong>.</li>

                      <li>Wait until all steps are complete.</li>

                    </ul>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Org Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164059e77 ">Companion org (the spoke)</td>

              <td data-label="Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d164059e80 ">
                <ul>
                  <li>Provision a Data Cloud One license.</li>

                  <li>Establish a connection between the Home org and the Companion org.</li>

                  <li>Verify that the connection status is Active and the companion connection
                    status is Succeeded.</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Before you begin, turn on and set up Data 360. For more information, see [Set Up and Maintain Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&language=en_US).

## Step 1: Complete Setup in Salesforce Go

Open the Field Service Operations setup from Salesforce Go. The configuration flow is the same for Home orgs and Companion orgs.

1. In Setup, select **Salesforce Go**.
2. Search for `Monitor & Drive Field Service Excellence` and select **View Features**. You can also explore other useful apps available under this feature set.
3. Under Field Service Operations, select **Keep going**.
4. Before proceeding, check for any notifications prompting you to complete the prerequisite setup. Select the **Complete setup** link in the notification, follow the self-guided setup instructions, and then return to this page to continue.
5. Select the tile for your environment.
    - In the Home org (the hub), select **Field Service Operations for Home Org**.
    - In the Companion org (the spoke), select **Field Service Operations for Companion Org**.
6. Select **Get Started**, and then **Turn On**.

## Step 2: Assign User Permissions

Give the right team members access to Field Service Operations.

To manage access the traditional way, select the **Go to Setup** shortcut on the assignment page to use standard permission sets or permission set groups.

1. Under Manage Users, select **Manage**.
2. Select a permission set. Select the appropriate tab to assign either Tableau Next Limited Consumer (for read-only access to freemium apps) or Data 360 User.
3. To locate your users, use the Users filter to switch between **All** users or those already **Assigned**.
4. To grant access, select the checkbox next to each user's name and then **Assign**.
    
    Monitor the dashboard counter to track the available license seats.

## Step 3: Deploy Data Kits (Companion Org Setups Only)

If you are installing Field Service Operations in a Companion org, you must first deploy the required data kits from your Home org so data flows properly to the companion data space. Skip this section if you are only configuring a standalone Home org.

1. Log in to the home org.
2. From Setup, search for and select Data Kits.
3. Select Service, and then select Deploy Data Kit.
4. When prompted, enter your Companion org ID and select the corresponding Data Space.
5. Return to Data Kits, select Field Service, and select Deploy Data Kit using the same Companion org ID and Data Space.

## Step 4: Install and Turn on Field Service Operations

Install the app in the target org (Home or Companion).

1. Log in to the org where you want to install the app.
2. On the Field Service Operations setup page, go to Install and Enable Field Service Operations, and select **Manage**.
3. Connect your data source.
    
    **Data Space**: Select your target data space. The default data space is preselected. Unless you explicitly want Home org data available in the Companion org's dashboard, don't select a Companion org-specific data space during the Home org installation.
4. Enter the installation details.
    
    - **App Name**: Enter a unique name for this installation instance.
    - **Description**: Add helpful context, such as the installation date, version, or target business unit.
    - **Log Level**: Adjust the logging detail level as needed for troubleshooting.
5. To begin deployment, select **Install**.

Installation typically takes several minutes to complete. Refresh the setup page or check Deployment Status in Setup to confirm the app status changes to Installed / Active. Once active, open the App Launcher, search for Field Service Operations, and verify that your dashboards load without data source errors.

## Step 1: Create a Data 360 Salesforce Connection

Before installing the Field Service data kit and Field Service Operations, connect Data Cloud to your Salesforce org.

1. On the Field Service Operations setup page, click **Connect** for the Create the Data Cloud Salesforce CRM Connection step.
2. Ensure you have an internal Salesforce connection.
    1. If no connections are listed, click **Connect**. Then click **Connect** again for the Salesforce org.
    2. If connections exist, make sure that you have a connection to the Salesforce org. If you don’t, click **New** and then click **Connect** for the Salesforce org.

Your Salesforce org is now connected as a data source and data action target.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To customize access to Data 360 objects used by Field Service Operations, grant object access according to your chosen Data Governance policy. If you have more than one data space, you must grant access to objects in each data space. Object names in non-default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>. For help, see [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US).

## Step 2: Enable Service Features

To install the Field Service data kit, you need to enable certain Service Cloud features, even if they're not currently in use for your operations.

On the Field Service Intelligence setup page, click **Enable** for the Enable Service Cloud Features step.

These features are automatically enabled.

- Email Drafts
- Email-to-Case
- Omni-Channel
- Skills-Based Routing
- Surveys

## Step 3: Assign Permission Sets

Assign the Tableau Next Limited Consumer and Data Cloud Admin Permission Sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The system permissions may already be enabled, making these steps a checklist.

1. From Setup, in the Quick Find box, enter users, and then select **Permission Sets**.
2. Assign the Tableau Next Limited Consumer and Data Cloud Admin permission sets.
3. Click **Save**.

## Step 4: Install the Field Service Data Kit

The Field Service data kit includes the Field Service data bundle and provides the necessary data streams, data model objects, and data mappings for Field Service Operations and Field Service Intelligence dashboards.

### Install the Service Data Kit

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you already have the Field Service data kit installed, reinstall it to ensure that it’s up to date. Upgrading the data kit is necessary to access the latest enhancements to Field Service Intelligence.

1. Click the Setup gear icon and then select **Data Cloud Setup**.
2. Under Configuration, select **Salesforce CRM**.
3. Find the Field Service Cloud bundle, and click the menu button on the right. Select **Install**.
4. In the Package Install flow, follow the standard process for installing a package.

To view the data kit details, go to Data Cloud Setup. Under Tools, select **Data Kits** and then click **ServiceDK**.

When you install the Field Service data kit in Data 360, all of the Field Service data mappings are created. When you install Field Service Operations, Data 360 data is ingested and Field Service data model objects are created for visualization in Tableau Next dashboards.

### Set Up Service Data in Data 360

1. In Data Cloud, go to the Data Streams tab and click **New**.
2. Select the Salesforce CRM connected data source and click **Next**.
3. Select your connected Salesforce org.
    
    If you have only one Salesforce org connected to Data 360, it’s selected by default.
4. Select **Data Bundles**, then select the following bundles:
    - Service data bundle
    - Field Service Related bundle
    - Field Service Core bundle
5. Click **Next**.
6. Select the default data space and click **Next**.
    
    The installed objects and fields are displayed. Don’t remove the data objects, fields, or mappings because Field Service Intelligence relies on the standard installation to populate the dashboards correctly.
7. Click **Deploy**
    
    The Field Service data bundle deploys data streams. The Data Streams tab displays the progress. When the data streams show an Active status, you’re ready to continue.

From the Setup menu, installed versions of Field Service Intelligence display as separate tabs. To view details about the app installation, select an app tab. The app details include the installation status, a list of installation events, and the tasks for each event. You can schedule app refreshes or refresh manually and see details of all the installed app resources like dashboards and data transforms.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

## Step 5: Enable Analytics

To use Field Service Intelligence, enable analytics and set up permissions.

1. On the Field Service Intelligence setup page, click **Assign** to assign permissions.
    
    This step assigns the admin permission sets to your user.
2. Go back to the Field Service Intelligence setup page and click **Enable** for the Enable Analytics step.

## Step 6: Install Field Service Operations

After Field Service data is ingested into Data 360 and Analytics is enabled, you’re ready to install Field Service Operations.

1. On the Field Service Operations Setup page, click **Start** for the Install and Enable Field Service Intelligence step.
    
    Field Service Operations checks whether your org includes the data and settings to transform the data model objects and create the dashboards and components. If you receive an error message, follow the instructions and then restart the installation process.
2. Complete the Field Service Operations installation.
    1. Give your instance a unique, easily recognizable name.
    2. Leave the log level as is, unless you require more information about the Field Service Operations installation.
    3. Select **Scheduled** and choose which hours and days to refresh Field Service Intelligence.
3. Click **Install**.
    
    Installing Field Service Operations can take a few minutes. To check the status, go to the App Install History page in Setup.

After Field Service Operations is successfully installed, assign the Tableau Einstein Included App Business User Permission Set to any users who need access to the dashboards.

To access Field Service Intelligence dashboards, go to the App Launcher and search for Field Service Operations. Click **Field Service Operations** to open it.

## Step 7: Update Field Service Permissions for Users

Assign the Tableau Einstein Included App Business User and Data Cloud User permission sets to users who view the dashboards.

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Search for the Tableau Einstein Included App Business User and Data Cloud User permission sets, and enable them for analytics users.