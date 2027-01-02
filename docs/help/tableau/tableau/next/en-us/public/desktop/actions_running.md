---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1adb0e4587d51f5be52eb4d8f951c9e7bd965830da2acdcd2f4a42622b541aa6
title: Running Actions
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cecb0fb197e3174b04cc8a3dd801281f6f4922aa0c7a5f1c4afa51ddfa53cb0
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Running Actions

Depending on how the action is created, you can run an action using one of the following three methods:

- Hover - Rest the pointer over a mark in the view to run the action. This option works well for highlight and filter actions within a dashboard.
- Select - Click on a mark in the view to run the action. This option works well for all types of actions.
- Menu - On Tableau Desktop, right-click (control-click on Mac) a selected mark in the view and then select an option on the context menu. On Tableau Server or Tableau Cloud, left-click (click on Mac) a selected mark in the view to see the context menu. This option works well for filter and URL actions.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0">
                    <colgroup><col title="1" style="width: 26;" class="Column-Column1">
                    <col title="2" style="width: 26;" class="Column-Column1">
                    <col title="3" style="width: 49;" class="Column-Column1">
                    </colgroup><tbody style="vertical-align: top;">
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><span class="uicontrol">Hover</span>
                            </td>
                            <td class="BodyE-Column1-Body1"><span class="uicontrol">Select</span>
                            </td>
                            <td class="BodyD-Column1-Body1"><span class="uicontrol">Menu</span>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/v0.0/public/desktop/en-us/Img/actions2.png" style="text-align: center;" alt="A scatter plot with two clusters of points.">
                            </td>
                            <td class="BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/v0.0/public/desktop/en-us/Img/actions4.png" style="text-align: center;" alt="A scatter plot with two clusters of points and a cursor selecting one mark.">
                            </td>
                            <td class="BodyA-Column1-Body1">
                                <img src="https://help.tableau.com/v0.0/public/desktop/en-us/Img/actions1.png" style="text-align: center;" alt="Tooltip with product name, Ship Mode, Profit, and Quality.">
                            </td>
                        </tr>
                    </tbody>
                </table>

Links are not always visible for every worksheet and mark. Because links are mapped to specific fields in the data source, links will only be available for the worksheets that use the mapped fields. For example, if you add a hyperlink that uses both Latitude and Longitude as parameters in the link, the link will only be available to worksheets that use Latitude and Longitude in the view. Additionally, the link is only available on marks and headers that contain relevant values.