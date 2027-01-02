---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aebd553da8ccfec1296abc431337dc852b36e17b442cfd36555caa5d02052aad
title: Control Access to Explain Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af3eca46a2e64e5a2e8a1256d213b1b0593c7bd6a9b635ed6e89313f3bc94fd0
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Control Access to Explain Data

Your access to Explain Data will vary depending on your site role and content permissions. Explain Data is always available to authors in Tableau Desktop. Authors with appropriate permissions can run Explain Data in editing mode in Tableau Cloud and Tableau Server.

Authors can also control whether Explain Data is available in viewing mode in published workbooks and which explanation types are displayed.

Be aware that Explain Data can surface values from dimensions and measures in the data source that aren't represented in the view. As an author, you should run Explain Data and test the resulting explanations to make sure that sensitive data isn't being exposed in your published workbooks.

## Who can access Explain Data

Explain Data is enabled by default at the site level. Server administrators (Tableau Server) and site administrators (Tableau Cloud) can control whether Explain Data is available for a site. For more information, [Disable or Enable Explain Data for a Site](https://help.tableau.com/current/public/desktop/en-us/explain_data_enable.htm).

<table class="table--plain">
                        <colgroup><col style="width: 30%;">
                        <col style="width: 70%;">
                        </colgroup><thead>
                            <tr>
                                <th class="table--plain" style="text-align: left;">Mode</th>
                                <th class="table--plain" style="text-align: left;">Who Can Access</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Viewing mode</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Tableau <b>Viewers</b>, <b>Explorers</b>, and <b>Creators</b> who have the Run Explain Data permission capability can run and explore Explain Data explanations in viewing mode.
							</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Editing mode</b>
                                    </p>
                                    <p style="font-weight: bold;">&nbsp;</p>
                                </td>
                                <td class="table--plain">
                                    <p>Tableau <b>Creators</b> can run Explain Data when editing a view in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud, or Tableau Server. <b>Explorers</b>  who have the Run Explain Data permission capability and editing permissions can run Explain Data when editing a workbook in Tableau Cloud or Tableau Server. </p>
                                    <p>Creators and Explorers who have editing permissions can open new worksheets for further analysis. </p>
                                    <p>They also can use Explain Data Settings to control who can use Explain Data and what they can see.</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## Control who can use Explain Data and what they can see

A combination of settings must be enabled to make Explain Data available in editing mode and viewing mode in Tableau Cloud and Tableau Server.

### Editing mode

Requirements for authors to run Explain Data or edit Explain Data settings in editing mode:

- Site setting: Availability of Explain Data set to Enable. Enabled by default.
- Site role: Creator, Explorer (can publish)
- Permissions: Run Explain Data capability set to Allowed. Unspecified by default. If you open a workbook (Tableau version 2022.1 or earlier) that used this permission in Tableau version 2022.2 or later, you will need to reset the Run Explain Data capability to Allowed.

**Note:** The Download Full Data capability for a Creator or Explorer (can publish) controls whether they see the View Full Data option in Extreme Values explanations. Viewers are always denied the Download Full Data capability. However, all users can see record-level details when the Extreme Values explanation type is enabled in Explain Data settings.

Creators and Explorers with editing permissions and the Run Explain Data permission capability can access **Explain Data Settings**, which provide options for controlling:

- The [explanation types that are displayed](#ControlExpTypes) in the Data Guide pane.
- The [fields that are included in, or excluded from](#ControlFields) statistical analysis.

These options are set for the entire workbook and can only be set in the Explain Data Settings dialog box.

### Viewing mode

Requirements for all users to run Explain Data in viewing mode:

- Site setting: Availability of Explain Data set to Enable. Enabled by default.
- Site role: Creator, Explorer, or Viewer
- Permissions: Run Explain Data capability set to Allowed. Unspecified by default. If you open a workbook (Tableau version 2022.1 or earlier) that used this permission in Tableau version 2022.2 or later, you will need to reset the Run Explain Data capability to Allowed.

**Note**: To see explanations of Detected Outliers in the Data Guide, users of a viz must have the Explain Data permission allowed for the workbook or view. The owner of the workbook will need to open the permissions settings for this workbook in Tableau Server or Tableau Cloud and allow the Explain Data permission to that user.

### Open the Explain Data Settings dialog box

1. From the Analysis menu, choose Explain Data Settings. Or, in the Data Guide pane, click the settings icon (bottom right).  
      
    ![Explain Data settings icon, depicted as a gear.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_settingsbutton.png)

### Include or exclude explanation types displayed by Explain Data

Creators and Explorers who have editing permissions can choose to exclude (or include) explanation types displayed for all workbook users.

1. In the **[Explain Data Settings](#OpenEXDsettings)** dialog box, click the Explanation Types tab.  
      
    ![A list of Explain Data explanation types with checkboxes to select or deselect each type.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_explanationtypes.png)
2. In the list of explanation types, select or clear an explanation type.
3. Click OK.

Test the setting by saving and closing the published workbook, and then opening a view from the workbook in viewing mode. Select a mark that typically has Extreme Value explanations, and then run Explain Data to check the explanation results.

### Include or exclude fields used for statistical analysis

Creators or Explorers who have editing permissions can choose to exclude (or include) fields that are eligible for analysis.

1. In the Data Guide pane (bottom right), choose the settings icon. Or, choose the Edit button in the [Analyzed Fields view](https://help.tableau.com/current/public/desktop/en-us/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Edit button on the Analyzed Fields pane.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_editfields.png)
2. In the **[Explain Data Settings](#OpenEXDsettings)** dialog box, click the Fields tab.
3. In the list of fields under Include, click the drop-down arrow and select Automatic to include an eligible field every time Explain Data runs for that workbook.  
      
    Note that fields must have less than 500 unique values to be included in the analysis.  
      
    ![Explain Data Settings window with a measure selected and the dropdown menu expanded to reveal options for including or excluding the field.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_excludefield.png)  
      
    Select Never Include to explicitly exclude the field.  
    Select Include None to run a statistical analysis on the data without considering fields.  
    Select Reset to return to the default settings.
4. Click OK.

Test the setting by saving the published workbook. Select a mark, and then run Explain Data to check the explanation results.

## Configure Tableau to allow users to share explanations via email and Slack

Tableau administrators can control whether explanations can be shared in viewing mode via email or Slack to other Tableau users.

Follow these steps to allow notifications and sharing via email and Slack in Tableau Cloud or Tableau Server:

1. Click Settings.
2. On the General tab, scroll down to Manage Notifications.
3. For Collaboration, select Share for On Tableau, Email, and Slack.

To share explanations via Slack, the Tableau app must be set up for your Slack workspace. Sharing explanations with Slack is enabled by default in Tableau Cloud.

In Tableau Server, an administrator will need to set up the Tableau app for Slack. For more information, see [Integrate Tableau with a Slack Workspace](https://help.tableau.com/current/server/en-us/slack_admin.htm).