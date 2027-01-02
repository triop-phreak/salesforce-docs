---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cec10825205f575de07a27b82ed7812b3f64dd80be4e6c9797cc5b56b81ea78a
title: Analyzed Fields in Explain Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd383d94090565d3a726fc4b15539a359bf9477772c60e391e7115f5c12050cf
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Analyzed Fields in Explain Data

Explain Data runs a statistical analysis on a dashboard or sheet to find marks that are outliers, or specifically on a mark you select. The analysis also considers possibly related data points from the data source that aren't represented in the current view.

Explain Data might not include every column from the data source in the analysis. In many cases, certain types of fields will be automatically excluded from the analysis. For more information, see [Fields excluded by default](#DefaultExcFields).

![Explain Data view analyzed fields.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_viewfields.gif)

**Note**: Dimensions with more than 500 unique values won't be considered for analysis (unless allowed by the author in Explain Data Settings).

All users can view information on which fields are included or excluded in the current analysis. Creators and Explorers who have editing permissions can edit the fields used by Explain Data for statistical analysis.

## View fields analyzed by Explain Data

When you expand an explanation for a measure that is contributing to the value of the mark, a link that indicates the number of fields considered in the analysis is displayed at the bottom of the Data Guide pane.

![Explain Data details with a link to view the 14 of 23 fields that are relevant to the higher sum value.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_fieldslink.png)

Click the link to see the list of fields included in or excluded from the current statistical analysis.

When a data source contains more than 1000 unvisualized dimensions or measures, you might see an alert asking if you want Explain Data to consider more fields. Click Explain All to run an analysis that includes more fields. The analysis may take longer to complete.

#### To view fields used by Explain Data for statistical analysis

1. [Run Explain Data on dashboard, sheet, or mark](https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm#RunExD).
2. In the Data Guide pane, under **Contributing to the value of**, click a measure name.  
      
    ![Explain Data details about an analyzed mark, with text highlighted that describes a higher than expected trip distance sum value of 8,800.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_viewfields1.png)
3. Click the _number-of-fields_ link at the bottom of the pane.  
      
    ![Explain Data details about an analyzed mark, with text highlighted that reads "12 of 23 fields".](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_viewfields2.png)

## Change fields used for statistical analysis

Creators and Explorers who have editing permissions can select fields to be included or excluded from the statistical analysis in the Fields tab of the Explain Data Settings dialog box.

![Explain Data Settings window that provides information about the data settings, including fields and data types.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_settings.png)

When a data source contains dimensions with a large number of unique values (up to 500), those fields won't be considered for analysis.

#### To edit the fields used by Explain Data for statistical analysis

Settings for analyzed fields are applied at the data source level.

1. Run Explain Data on a mark when editing a view.
2. In the Data Guide pane, click the settings icon at the bottom of the pane. Or, click the Edit button in the Analyzed Fields view ([how to open analyzed fields](#ViewAnalyzed)).  
      
    ![Edit button on the Analyzed Fields pane.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_editfields.png)
3. In the Explain Data Settings dialog box, click the Fields tab.
4. Click a drop-down arrow next to a field name, select Automatic or Never Include, and then click OK.  
      
    Note that fields must have less than 500 unique values to be included in the analysis.  
      
    ![Explain Data Settings window with a measure selected and the dropdown menu expanded to reveal options for including or excluding the field.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_excludefield.png)

## Fields excluded by default

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 45%;">
                    <col style="width: 55%;">
                    </colgroup><thead>
                        <tr>
                            <th>Fields excluded by default</th>
                            <th>Reasons for exclusion</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>All unvisualized measures when there are more than 1,000 measures in the data source.
</p>
                                <p>All unvisualized dimensions when there are more than 1,000 dimensions in the data source.</p>
                            </td>
                            <td>
                                <p>Computing explanations for more than 1000 unvisualized measures or dimensions can take longer to compute, sometimes several minutes. These fields are excluded by default for initial analysis, but you can choose to include them for further analysis.</p>
                                <p>In this situation, you might see an alert asking if you want Explain Data to consider more fields. Click the alert link to get more information. Click <span class="uicontrol">Explain All</span> to run an analysis that includes more fields.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Fields that use geometry, latitude, or
longitude</td>
                            <td> Geometry, latitude, or longitude by themselves can never be explanations. It is highly likely that an explanation that calls out the latitude or the longitude as an explanation is due to a spurious correlation and not a probable explanation.</td>
                        </tr>
                        <tr>
                            <td>
Dimensions with high cardinality (dimensions with &gt; 500 members)</td>
                            <td>
                                <p>High cardinality dimensions take longer to compute. Dimensions with more than 500 unique values will not be considered for analysis.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Groups, bins, or sets</td>
                            <td>Not currently supported.</td>
                        </tr>
                        <tr>
                            <td>
Table calculations</td>
                            <td>Table calculations cannot be analyzed when table calculations are at a different level of detail than the view.</td>
                        </tr>
                        <tr>
                            <td>Unvisualized measures that can't be averaged</td>
                            <td>Unvisualized measures that can't be averaged include measures that are calculated fields where the calculation expression includes aggregations (display as AGG() fields when added to the sheet).</td>
                        </tr>
                        <tr>
                            <td>Discrete measures and continuous dimensions</td>
                            <td>Not currently supported.</td>
                        </tr>
                        <tr>
                            <td>Hidden fields</td>
                            <td>Not available.</td>
                        </tr>
                        <tr>
                            <td>Calculated fields with errors</td>
                            <td>No values present to analyze.</td>
                        </tr>
                    </tbody>
                </table>