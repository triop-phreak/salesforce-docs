---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b92bbadf16dee4310db8a83e839ab544abd01f223e82dddcbcd3e8626141021
title: Highlight Actions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24396ce82d65850cf1206a3a550b9c5bc774ede43dd39e4cb2cb66eee14bb799
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Highlight Actions

Highlight actions allow you to call attention to marks of interest by coloring specific marks and dimming all others. You can highlight marks in the view using a variety of tools. For example, you can manually select the marks you want to highlight, use the legend to select related marks, use the highlighter to search for marks in context or create an advanced highlight action.

The following table describes the different methods you can use to highlight marks in a view, dashboard, or story.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Highlight method</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Benefits</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1">When you might use this</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/en-us/inspectdata_pan_zoom.htm#Select" class="xref">Select marks</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>
                               Manually select a group of marks to highlight in a view.
                            </li>
                                    <li>
                                        <p>Your selection is saved with the workbook.</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                When you want to manually highlight a selection of marks and dim all others.
                            </li>
                                    <li>
                                        <p>Works well with small domains or views with a small amount of data.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Legends</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>
                                Supports one-way and two-way highlighting.
                            </li>
                                    <li>
                                        <p>Highlight on color, size, or shape.</p>
                                    </li>
                                    <li>
                                        <p>You can disable or enable the highlighting action for the workbook or sheets from the toolbar.</p>
                                    </li>
                                    <li>
                                        <p>Your selection is saved with the workbook and can be included in dashboards and stories and when publishing.</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                When you want to focus on select members in a view and dim all others.
                            </li>
                                    <li>
                                        <p>When you want to highlight using onlythe legend or the legend and the view.</p>
                                    </li>
                                    <li>
                                        <p>Works well with small domains or views with a small amount of data.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Highlighter</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>
                                Search for data points in a view using keywords or select from a drop-down list.
                            </li>
                                    <li>
                                        <p>Highlight marks while maintaining the context of the other data points.</p>
                                    </li>
                                    <li>
                                        <p>Values automatically update when the underlying data is updated.</p>
                                    </li>
                                    <li>
                                        <p>Highlighters added to worksheets also appear on dashboards and stories.</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                When you want to highlight a mark or group of marks for a discrete field that is included in the view.
                            </li>
                                    <li>
                                        <p>When you want to do ad hoc comparisons with instant highlighting.</p>
                                    </li>
                                    <li>
                                        <p>Works well with large domains and large amounts of data.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Actions (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> only)</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <ul>
                                    <li>
                                Highlight data based on  criteria that you define.
                            </li>
                                    <li>
                                        <p>Specify the source and target sheets to apply the highlight action to.</p>
                                    </li>
                                    <li>
                                        <p>Specify the fields to use for highlighting.</p>
                                    </li>
                                    <li>
                                        <p>You can specify different types of actions to run on the same click (for example, filter and highlight).</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <ul>
                                    <li>
                                When you want to build interactive exploration into a dashboard.
                            </li>
                                    <li>
                                        <p>When you want to highlight data points in a dashboard using specific fields.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Other articles in this section